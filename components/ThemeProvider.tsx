'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { ThemeProvider as MUIThemeProvider, createTheme, CssBaseline } from '@mui/material'

type ThemeMode = 'light' | 'dark'

interface ThemeContextType {
  mode: ThemeMode
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedMode = localStorage.getItem('theme') as ThemeMode
    if (savedMode) {
      setMode(savedMode)
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setMode('dark')
    }
  }, [])

  const toggleTheme = () => {
    const newMode = mode === 'light' ? 'dark' : 'light'
    setMode(newMode)
    localStorage.setItem('theme', newMode)
  }

  const theme = createTheme({
    palette: {
      mode,
      primary: {
        main: mode === 'light' ? 'hsl(0, 0%, 100%)' : 'hsl(209, 23%, 22%)',
      },
      background: {
        default: mode === 'light' ? 'hsl(0, 0%, 98%)' : 'hsl(207, 26%, 17%)',
        paper: mode === 'light' ? 'hsl(0, 0%, 100%)' : 'hsl(209, 23%, 22%)',
      },
      text: {
        primary: mode === 'light' ? 'hsl(200, 15%, 8%)' : 'hsl(0, 0%, 100%)',
        secondary: mode === 'light' ? 'hsl(0, 0%, 52%)' : 'hsl(0, 0%, 100%)',
      },
    },
    typography: {
      fontFamily: "'Nunito Sans', sans-serif",
      fontWeightLight: 300,
      fontWeightRegular: 400,
      fontWeightMedium: 600,
      fontWeightBold: 800,
      h1: {
        fontSize: '24px',
        fontWeight: 800,
      },
      h2: {
        fontSize: '18px',
        fontWeight: 600,
      },
      body1: {
        fontSize: '14px',
        fontWeight: 300,
      },
      body2: {
        fontSize: '16px',
        fontWeight: 300,
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            boxShadow: 'none',
            '&:hover': {
              boxShadow: 'none',
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          },
        },
      },
    },
  })

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <MUIThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MUIThemeProvider>
    </ThemeContext.Provider>
  )
}

