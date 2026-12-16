function Contact() {
  return (
    <div>
      <h1>Contact Nexora Technology</h1>

      <p>We would love to hear from you!</p>

      <form>
        <input
          type="text"
          placeholder="Enter your Name"
          required
        />

        <br /><br />

        <input
          type="email"
          placeholder="Enter your Email"
          required
        />

        <br /><br />

        <textarea
          placeholder="Enter your Message"
          required
        />

        <br /><br />

        <button type="submit">Send Message</button>
      </form>
    </div>
  )
}

export default Contact