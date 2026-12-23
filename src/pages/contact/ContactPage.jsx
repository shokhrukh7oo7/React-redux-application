import "./ContactPage.css";

const ContactPage = () => {
  return (
    <div className="contact-wrapper">
      <form>
        <div className="form-wrapper">
          <div className="form-field">
            <label htmlFor="exampleFormControlInput1" className="form-label">
              Your name
            </label>
            <input type="text" className="form-control" id="exampleFormControlInput1" placeholder="Alex Morgan" />
          </div>
          <div className="form-field">
            <label htmlFor="exampleFormControlInput1" className="form-label">
              Email Address
            </label>
            <input type="email" className="form-control" id="exampleFormControlInput1" placeholder="alex@company.com" />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="exampleFormControlInput1" className="form-label">
            Project Details
          </label>
          <textarea
            name="comment"
            id="comment"
            placeholder="Tell me about what you're building, approximate scope, and timeline..."
            rows={5}
            cols={50}
          ></textarea>
        </div>
        <button>Send Message</button>
      </form>
    </div>
  );
};

export default ContactPage;
