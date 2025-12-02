'use client'

import { useState, useEffect } from 'react'
import { Container, Box, Button, Typography, Grid, Chip, CircularProgress } from '@mui/material'
import { ArrowBack } from '@mui/icons-material'
import Header from '@/components/Header'
import { Country } from '@/types/country'
import { getCountryByCode, getCountriesByCodes } from '@/lib/api'
import { useRouter, useParams } from 'next/navigation'

export default function CountryDetail() {
  const [country, setCountry] = useState<Country | null>(null)
  const [borderCountries, setBorderCountries] = useState<Country[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const params = useParams()
  const code = params?.code as string

  useEffect(() => {
    if (code) {
      loadCountry()
    }
  }, [code])

  const loadCountry = async () => {
    try {
      setLoading(true)
      const data = await getCountryByCode(code)
      setCountry(data)

      if (data.borders && data.borders.length > 0) {
        const borders = await getCountriesByCodes(data.borders)
        setBorderCountries(borders)
      }
    } catch (error) {
      console.error('Error loading country:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBorderClick = (borderCode: string) => {
    router.push(`/country/${borderCode}`)
  }

  if (loading) {
    return (
      <>
        <Header />
        <Container maxWidth="xl" sx={{ py: 8, display: 'flex', justifyContent: 'center' }}>
          <CircularProgress />
        </Container>
      </>
    )
  }

  if (!country) {
    return (
      <>
        <Header />
        <Container maxWidth="xl" sx={{ py: 8 }}>
          <Typography variant="h2">Country not found</Typography>
        </Container>
      </>
    )
  }

  const nativeName = country.name.nativeName
    ? Object.values(country.name.nativeName)[0]?.common || country.name.common
    : country.name.common

  const currencies = country.currencies
    ? Object.values(country.currencies).map(c => c.name).join(', ')
    : 'N/A'

  const languages = country.languages
    ? Object.values(country.languages).join(', ')
    : 'N/A'

  return (
    <>
      <Header />
      <Container maxWidth="xl" sx={{ py: 4, px: { xs: 2, sm: 4 } }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => router.back()}
          sx={{
            mb: 4,
            backgroundColor: 'background.paper',
            color: 'text.primary',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            '&:hover': {
              backgroundColor: 'action.hover',
            },
          }}
        >
          Back
        </Button>

        <Grid container spacing={8} alignItems="center">
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src={country.flags.png}
              alt={country.flags.alt || country.name.common}
              sx={{
                width: '100%',
                height: { xs: '300px', md: '400px' },
                borderRadius: 1,
                objectFit: 'cover',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h1" gutterBottom sx={{ mb: 3, fontSize: { xs: '24px', sm: '32px' } }}>
              {country.name.common}
            </Typography>

            <Grid container spacing={4} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Native Name:</strong> {nativeName}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Population:</strong> {country.population.toLocaleString()}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Region:</strong> {country.region}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Sub Region:</strong> {country.subregion || 'N/A'}
                </Typography>
                <Typography variant="body2">
                  <strong>Capital:</strong> {country.capital?.[0] || 'N/A'}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Top Level Domain:</strong> {country.tld?.join(', ') || 'N/A'}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  <strong>Currencies:</strong> {currencies}
                </Typography>
                <Typography variant="body2">
                  <strong>Languages:</strong> {languages}
                </Typography>
              </Grid>
            </Grid>

            {borderCountries.length > 0 && (
              <Box>
                <Typography variant="body2" sx={{ mb: 2, fontWeight: 600 }}>
                  <strong>Border Countries:</strong>
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {borderCountries.map((border) => (
                    <Chip
                      key={border.cca3}
                      label={border.name.common}
                      onClick={() => handleBorderClick(border.cca3)}
                      sx={{
                        cursor: 'pointer',
                        backgroundColor: 'background.paper',
                        color: 'text.primary',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                        '&:hover': {
                          backgroundColor: 'action.hover',
                        },
                      }}
                    />
                  ))}
                </Box>
              </Box>
            )}
          </Grid>
        </Grid>
      </Container>
    </>
  )
}

