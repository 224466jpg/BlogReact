import React from 'react'

const App = () => {
  return (
    <>
      <div>
        <h1>AI blogs</h1>

        <ul>
          <li>Blog 1</li>
          <li>Blog 2</li>
          <li>Blog 3</li>
        </ul>

        <ol>
          <li>upper case</li>
          <li>lower case</li>
          <li>middle case</li>
        </ol>
      </div>

      <h2>Contact Us</h2>

      <div>
        <form>
          <label htmlFor="name">Name:</label><br />
          <input type="text" id="name" name="name" required />
          <br /><br />

          <label htmlFor="email">Gmail:</label><br />
          <input type="email" id="email" name="email" placeholder="example@gmail.com" required />
          <br /><br />

          <label htmlFor="message">Message:</label><br />
          <textarea id="message" name="message" rows="5" cols="30" required></textarea>
          <br /><br />

          <button type="submit">Send Message</button>
        </form>
      </div>
    </>
  )
}

export default App