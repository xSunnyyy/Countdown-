import { HashRouter, Route, Routes } from 'react-router-dom'
import { CountdownsProvider } from './context/CountdownsContext'
import { SettingsProvider } from './context/SettingsContext'
import { NowProvider } from './context/NowContext'
import { Layout } from './components/Layout'
import { HomeScreen } from './screens/HomeScreen'
import { CountdownFormScreen } from './screens/CountdownFormScreen'
import { CountdownDetailScreen } from './screens/CountdownDetailScreen'
import { SettingsScreen } from './screens/SettingsScreen'
import { useCountdownNotifications } from './hooks/useCountdownNotifications'

function AppRoutes() {
  useCountdownNotifications()

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <HomeScreen />
          </Layout>
        }
      />
      <Route
        path="/add"
        element={
          <Layout>
            <CountdownFormScreen mode="add" />
          </Layout>
        }
      />
      <Route
        path="/edit/:id"
        element={
          <Layout>
            <CountdownFormScreen mode="edit" />
          </Layout>
        }
      />
      <Route
        path="/countdown/:id"
        element={
          <Layout hideNav>
            <CountdownDetailScreen />
          </Layout>
        }
      />
      <Route
        path="/settings"
        element={
          <Layout>
            <SettingsScreen />
          </Layout>
        }
      />
    </Routes>
  )
}

function App() {
  return (
    <SettingsProvider>
      <CountdownsProvider>
        <NowProvider>
          <HashRouter>
            <AppRoutes />
          </HashRouter>
        </NowProvider>
      </CountdownsProvider>
    </SettingsProvider>
  )
}

export default App
