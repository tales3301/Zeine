import './globals.css'
import { AppointmentProvider } from '../context/AppointmentContext'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <title>Zeine Medical - Agendamento de Consultas</title>
        <meta name="description" content="Sistema completo de agendamento de consultas médicas" />
      </head>
      <body suppressHydrationWarning>
        <AppointmentProvider>
          {children}
        </AppointmentProvider>
      </body>
    </html>
  )
}
