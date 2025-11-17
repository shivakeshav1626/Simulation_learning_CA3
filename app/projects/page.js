export const dynamic = 'force-static'

import projects from './projects.json'

export default function Projects(){
  return (
    <div>
      <section className="card">
        <h1>Projects</h1>
        <p style={{color:'#666'}}>Statically rendered list of sample projects loaded from a local JSON file.</p>
        <div className="projects-grid">
          {projects.map(p=> (
            <article key={p.id} className="card">
              <div className="project-title">{p.title}</div>
              <p style={{color:'#666'}}>{p.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
