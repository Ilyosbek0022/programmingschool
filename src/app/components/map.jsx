export default function Map() {
  return (
    <div style={{ width: "100%", height: "400px" }}>
      <iframe
        src="https://maps.app.goo.gl/p7VW8fQMBWZfAuDm8"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
}
