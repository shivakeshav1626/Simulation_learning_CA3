import Image from 'next/image'

export default function About(){
  return (
    <div>
      <section className="card">
        <h1>About Me</h1>
        <div style={{display:'flex',gap:16,alignItems:'center'}}>
          <Image src="/profile.svg" alt="profile" width={100} height={100} className="profile" />
          <div>
            <p>I am a student learning web development. I build small apps and write about my experiences and projects. This portfolio demonstrates file-based routing, static rendering for some pages, and a simple API route for contact form submissions.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
