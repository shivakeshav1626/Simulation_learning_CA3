import Image from 'next/image'

export default function Home(){
  return (
    <div>
      <section className="card hero">
        <div>
          <h1>Shiva Keshav</h1>
          <p style={{color:'#444'}}>Hi — I am a student building projects and writing about what I learn. Welcome to my portfolio and blog.</p>
        </div>
        <Image src="/profile.svg" alt="profile" width={120} height={120} className="profile" />
      </section>

      <section className="card">
        <h2>Quick Links</h2>
        <ul>
          <li>See <a href="/projects">projects</a> (statically rendered)</li>
          <li>Read the <a href="/blog">blog</a> (statically rendered)</li>
          <li>Contact me via <a href="/contact">contact form</a></li>
        </ul>
      </section>
    </div>
  )
}
