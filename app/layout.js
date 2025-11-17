import './globals.css'
import Nav from './components/Nav'

export const metadata = {
  title: 'Student Portfolio',
  description: 'A personal portfolio and blog built with Next.js App Router'
}

export default function RootLayout({ children }){
  return (
    <html lang="en">
      <body>
        <header className="card"><Nav/></header>
        <main>{children}</main>
        <footer style={{textAlign:'center',padding:'2rem'}} className="card">© {new Date().getFullYear()} Student Name</footer>
      </body>
    </html>
  )
}
