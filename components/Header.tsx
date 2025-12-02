'use client'

import { AppBar, Toolbar, Typography, IconButton, Box } from '@mui/material'
import { Brightness4, Brightness7 } from '@mui/icons-material'
import { useTheme } from './ThemeProvider'

export default function Header() {
  const { mode, toggleTheme } = useTheme()

  return (
    <AppBar 
      position="static" 
      elevation={0}
      sx={{
        backgroundColor: 'background.paper',
        color: 'text.primary',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Toolbar sx={{ maxWidth: '1440px', width: '100%', mx: 'auto', px: { xs: 2, sm: 4 } }}>
        <Typography variant="h1" component="h1" sx={{ flexGrow: 1, fontSize: { xs: '18px', sm: '24px' } }}>
          Where in the world?
        </Typography>
        <IconButton
          onClick={toggleTheme}
          color="inherit"
          aria-label="toggle theme"
          sx={{ textTransform: 'none' }}
        >
          {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
          <Box component="span" sx={{ ml: 1, fontSize: '14px', fontWeight: 600 }}>
            {mode === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </Box>
        </IconButton>
      </Toolbar>
    </AppBar>
  )
}

