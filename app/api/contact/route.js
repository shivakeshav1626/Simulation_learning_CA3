export async function POST(request){
  try{
    const data = await request.json()
    // Log the submitted form data to the server console
    console.log('Contact form submission:', data)
    return new Response(JSON.stringify({ok:true}), {status:200, headers:{'Content-Type':'application/json'}})
  }catch(err){
    console.error('Error in /api/contact', err)
    return new Response(JSON.stringify({ok:false}), {status:500, headers:{'Content-Type':'application/json'}})
  }
}
