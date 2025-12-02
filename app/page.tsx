'use client'

import { useState, useEffect } from 'react'
import { Container, Grid, TextField, Select, MenuItem, FormControl, InputLabel, Box, Card, CardContent, CardMedia, Typography, CircularProgress } from '@mui/material'
import { Search as SearchIcon } from '@mui/icons-material'
import Header from '@/components/Header'
import { Country } from '@/types/country'
import { getAllCountries, searchCountries, filterCountriesByRegion } from '@/lib/api'
import { useRouter } from 'next/navigation'

const regions = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania']

export default function Home() {
  const [countries, setCountries] = useState<Country[]>([])
  const [filteredCountries, setFilteredCountries] = useState<Country[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('All')
  const router = useRouter()

  useEffect(() => {
    loadCountries()
  }, [])

  useEffect(() => {
    if (countries.length > 0) {
      filterAndSearch()
    }
  }, [searchQuery, selectedRegion])

  const loadCountries = async () => {
    try {
      setLoading(true)
      const data = await getAllCountries()
      setCountries(data)
      setFilteredCountries(data)
    } catch (error) {
      console.error('Error loading countries:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterAndSearch = async () => {
    try {
      setLoading(true)
      let result: Country[] = []

      if (selectedRegion === 'All' && !searchQuery) {
        result = countries
      } else if (selectedRegion !== 'All' && !searchQuery) {
        result = await filterCountriesByRegion(selectedRegion)
      } else if (selectedRegion === 'All' && searchQuery) {
        result = await searchCountries(searchQuery)
      } else {
        const regionResults = await filterCountriesByRegion(selectedRegion)
        result = regionResults.filter(country =>
          country.name.common.toLowerCase().includes(searchQuery.toLowerCase())
        )
      }

      setFilteredCountries(result)
    } catch (error) {
      console.error('Error filtering/searching:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCountryClick = (cca3: string) => {
    router.push(`/country/${cca3}`)
  }

  return (
    <>
      <Header />
      <Container maxWidth="xl" sx={{ py: 4, px: { xs: 2, sm: 4 } }}>
        <Box sx={{ mb: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3, justifyContent: 'space-between' }}>
          <TextField
            placeholder="Search for a country..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{
              maxWidth: { xs: '100%', sm: '480px' },
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'background.paper',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              },
            }}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
          />
          <FormControl sx={{ minWidth: { xs: '100%', sm: '200px' } }}>
            <InputLabel>Filter by Region</InputLabel>
            <Select
              value={selectedRegion}
              label="Filter by Region"
              onChange={(e) => setSelectedRegion(e.target.value)}
              sx={{
                backgroundColor: 'background.paper',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              }}
            >
              {regions.map((region) => (
                <MenuItem key={region} value={region}>
                  {region}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
            <CircularProgress />
          </Box>
        ) : filteredCountries.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h2">No countries found</Typography>
          </Box>
        ) : (
          <Grid container spacing={4}>
            {filteredCountries.map((country) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={country.cca3}>
                <Card
                  sx={{
                    height: '100%',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                    },
                  }}
                  onClick={() => handleCountryClick(country.cca3)}
                >
                  <CardMedia
                    component="img"
                    height="160"
                    image={country.flags.png}
                    alt={country.flags.alt || country.name.common}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent>
                    <Typography variant="h2" gutterBottom sx={{ fontSize: '18px', fontWeight: 800, mb: 2 }}>
                      {country.name.common}
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 0.5 }}>
                      <strong>Population:</strong> {country.population.toLocaleString()}
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 0.5 }}>
                      <strong>Region:</strong> {country.region}
                    </Typography>
                    {country.capital && country.capital.length > 0 && (
                      <Typography variant="body1">
                        <strong>Capital:</strong> {country.capital[0]}
                      </Typography>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </>
  )
}

