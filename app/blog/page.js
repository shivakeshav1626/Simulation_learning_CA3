export const dynamic = 'force-static'

import posts from './blog.json'

export default function Blog(){
  return (
    <div>
      <section className="card">
        <h1>Blog</h1>
        <p style={{color:'#666'}}>A statically rendered list of blog posts loaded from a local JSON file.</p>
        <ul>
          {posts.map(p=> (
            <li key={p.id} className="card">
              <h3>{p.title}</h3>
              <p style={{color:'#666'}}>{p.excerpt}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
