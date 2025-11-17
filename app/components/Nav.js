import Link from 'next/link'

export default function Nav(){
  return (
    <nav style={{maxWidth:900,margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
      <div>
        <Link href="/">Home</Link>
        <Link href="/about" style={{marginLeft:12}}>About</Link>
        <Link href="/projects" style={{marginLeft:12}}>Projects</Link>
        <Link href="/blog" style={{marginLeft:12}}>Blog</Link>
        <Link href="/contact" style={{marginLeft:12}}>Contact</Link>
      </div>
      <div style={{color:'#999'}}>Student Portfolio</div>
    </nav>
  )
}
