export default function About() {
  return (
    <div className="container">
      <div className="card">
        <h2 style={{marginTop:0}}>About ISHTARI E</h2>
        <p style={{marginBottom:12}}>
          ISHTARI E started as a passion project between Charbel Assaad and Jad Bacha as a project requested by Dr.Maroun, driven by a shared love for technology, craftsmanship, and community. What began as countless late nights tinkering with gadgets and curating the best tech for friends grew into a vision: a welcoming space where anyone could discover, learn, and fall in love with modern technology.
        </p>
        <p style={{marginBottom:12}}>
          Our journey kicked off in Batroun, where we opened our very first shop — a cozy corner filled with reliable devices and friendly advice. As the community grew, we expanded to Kaslik, right next to USEK, to be close to students, creators, and professionals who rely on the right tools every day. Today, ISHTARI E is more than a store: it’s a hub for honest guidance, quality products, and a simple, enjoyable shopping experience.
        </p>
        <p style={{marginBottom:12}}>
          Whether you’re upgrading your workflow, gaming setup, or your everyday essentials, we’re here to help you choose confidently and use your tech to its fullest.
        </p>
      </div>

      <div className="card" style={{marginTop:16}}>
        <h3 style={{marginTop:0}}>Find Us</h3>
        <p className="help">Below are our two branches. Tap to open directions.</p>
        <div className="grid" style={{gridTemplateColumns:'1fr 1fr', gap:16}}>
          <div>
            <h4 style={{margin:'0 0 8px'}}>Kaslik — next to USEK</h4>
            <div className="map-container">
              <iframe
                title="ISHTARI E Kaslik"
                src="https://www.google.com/maps?q=USEK+Kaslik+Lebanon&output=embed"
                width="100%"
                height="300"
                style={{border:0, borderRadius:'8px'}}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
          <div>
            <h4 style={{margin:'0 0 8px'}}>Batroun — our first shop</h4>
            <div className="map-container">
              <iframe
                title="ISHTARI E Batroun"
                src="https://www.google.com/maps?q=Batroun+Lebanon&output=embed"
                width="100%"
                height="300"
                style={{border:0, borderRadius:'8px'}}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}