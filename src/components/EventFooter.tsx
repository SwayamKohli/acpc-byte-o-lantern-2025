export default function EventFooter() {
  return (
    <footer style={{
      marginTop: '3rem',
      paddingTop: '1.5rem',
      borderTop: '1px solid #333',
      textAlign: 'center',
      fontSize: '0.9rem',
      color: '#888'
    }}>
      <p>
        Organised by <strong>Amity Competitive Programming Club (ACPC)</strong><br/>
        Department of Information Technology • ASET, Amity University Uttar Pradesh, Noida
      </p>
      
      <div style={{ marginTop: '0.75rem' }}>
        <a 
          href="https://chat.whatsapp.com/Bl5ImRHTyPR945bWfizvEL?mode=wwc" 
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#25D366', textDecoration: 'underline', marginRight: '1rem' }}
        >
          💬 WhatsApp Group
        </a>
        <a 
          href="https://instagram.com/acpc_amity" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ color: '#E1306C', textDecoration: 'underline' }}
        >
          📸 Instagram
        </a>
      </div>

      {/* Personal  — professional & subtle */}
      <p style={{ marginTop: '1.25rem', fontSize: '0.85rem', color: '#666' }}>
        Made with ❤️ by <strong>Swayam Kohli</strong><br/>
        President ACPC<br/>
        <a 
          href="https://linkedin.com/in/swayam-kohli-939801292" 
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: '#FF7F00', textDecoration: 'underline' }}
        >
          🔗 Connect on LinkedIn
        </a>
      </p>
    </footer>
  );
}