import Form from "./Form";

// Guestbook page: the form, plus a section for visitors (filled in Part 2)
function Guestbook({ countries }) {
  return (
    <section className="guestbook">
      <h1>Sign the Guestbook</h1>
      <p>Tell us who you are and where you're from. Everyone's welcome!</p>

      {/* The form needs countries to build the dropdown */}
      <Form countries={countries} />

      <h2>Who's Stopped By</h2>
      <p>A running list of visitors from around the world, newest first.</p>
    </section>
  );
}

export default Guestbook;
