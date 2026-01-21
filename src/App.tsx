import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Button } from './components/ui/button'
import { Separator } from './components/ui/separator'
import './App.css'

function App() {
  // Using the common namespace (default)
  const { t: tCommon } = useTranslation('common')
  
  // Using the dashboard namespace
  const { t: tDashboard } = useTranslation('dashboard')
  
  // Using the auth namespace
  const { t: tAuth } = useTranslation('auth')

  return (
    <div className="container mx-auto p-8 space-y-8">
      {/* Header with Language Switcher */}
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">{tCommon('welcome')}</h1>
        <LanguageSwitcher />
      </div>

      <Separator />

      {/* Common Namespace Example */}
      <Card>
        <CardHeader>
          <CardTitle>Common Namespace Example</CardTitle>
          <CardDescription>Translations from common.json</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            <Button variant="default">{tCommon('save')}</Button>
            <Button variant="outline">{tCommon('cancel')}</Button>
            <Button variant="destructive">{tCommon('delete')}</Button>
            <Button variant="secondary">{tCommon('edit')}</Button>
          </div>
          <p className="text-sm text-muted-foreground">
            {tCommon('language')}: <span className="font-semibold">{tCommon('settings')}</span>
          </p>
        </CardContent>
      </Card>

      {/* Dashboard Namespace Example */}
      <Card>
        <CardHeader>
          <CardTitle>{tDashboard('title')}</CardTitle>
          <CardDescription>Translations from dashboard.json</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <h3 className="font-semibold">{tDashboard('overview')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{tDashboard('stats.users')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">1,234</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{tDashboard('stats.revenue')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">$45,678</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{tDashboard('stats.orders')}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">567</p>
              </CardContent>
            </Card>
          </div>
          <div className="flex justify-between items-center">
            <h4 className="font-medium">{tDashboard('recentActivity')}</h4>
            <Button variant="link">{tDashboard('viewAll')}</Button>
          </div>
        </CardContent>
      </Card>

      {/* Auth Namespace Example */}
      <Card>
        <CardHeader>
          <CardTitle>{tAuth('login')}</CardTitle>
          <CardDescription>Translations from auth.json</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">{tAuth('email')}</label>
            <input 
              type="email" 
              placeholder={tAuth('email')}
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">{tAuth('password')}</label>
            <input 
              type="password" 
              placeholder={tAuth('password')}
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember" className="text-sm">{tAuth('rememberMe')}</label>
          </div>
          <div className="flex gap-2">
            <Button className="flex-1">{tAuth('login')}</Button>
            <Button variant="outline" className="flex-1">{tAuth('register')}</Button>
          </div>
          <Button variant="link" className="w-full">{tAuth('forgotPassword')}</Button>
          
          {/* Error Messages Example */}
          <div className="space-y-1 text-sm text-red-500">
            <p>• {tAuth('errors.invalidEmail')}</p>
            <p>• {tAuth('errors.passwordTooShort')}</p>
            <p>• {tAuth('errors.passwordMismatch')}</p>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center text-sm text-muted-foreground">
        <p>{tCommon('goodbye')} 👋</p>
      </div>
    </div>
  )
}

export default App
