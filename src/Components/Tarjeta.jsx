

export const Tarjeta = ({ name, age, city, address, phone, email }) => {
  return (
    <>
<div style={{ width: "380px", padding: "32px", borderRadius: "18px", backgroundImage: "url('https://png.pngtree.com/background/20250213/original/pngtree-roses-and-gift-card-on-pink-background-picture-image_12871169.jpg')", backgroundSize: "cover", backgroundPosition: "center", boxShadow: "0 0 35px rgba(0, 255, 255, 0.25)", border: "1px solid rgba(0,255,255,0.25)", backdropFilter: "blur(10px)", display: "flex", flexDirection: "column", gap: "14px", color: "#e8f9ff", fontFamily: "'Orbitron', sans-serif", textShadow: "0 0 8px rgba(0,255,255,0.7)", color: "#000000" }} >
           <h1 style={{ margin: 0, fontSize: "26px", letterSpacing: "2px" }}>{name}</h1>
            <p>Age: {age}</p>
            <p>City: {city}</p>
            <p>Address: {address}</p>
            <p>Phone: {phone}</p>
            <p>Email: {email}</p>
        </div>
    </>
  )
}

