import profile from "./assets/images/avatar.jpg";
function Profile() {
  const links = [
    {
      platform: "GitHub",
      path: "https://github.com/akssatheesh/",
    },
    {
      platform: "LinkedIn",
      path: "www.linkedin.com/in/satheesh-aks",
    },
    {
      platform: "Email",
      path: "satheeshmca23@gmail.com",
    },
    {
      platform: "Leetcode",
      path: "https://leetcode.com/u/Satheeshaks/",
    },
    {
      platform: "CV",
      path: "https://drive.google.com/file/d/1KMftjKJfgwYx8MpyZAWFqCtZZrPg8EyN/view?usp=sharing",
    },
  ];
  const info = {
    name: "Satheesh S",
    place: "Tirupathur, Tamil Nadu, India",
    designation: "Software Developer",
  };

  return (
    <div id="profile-card">
      <section id="profile-pic">
        <img src={profile} alt="Satheesh S" />
      </section>
      <section id="details">
        <aside id="info">
          <h2>{info.name}</h2>
          <h3>{info.place}</h3>
        </aside>
        <aside id="position">
          <q>{info.designation}</q>
        </aside>
      </section>
      <section id="social-links">
        {links.map((link, index) => {
          return (
            <a key={index} href={link.path} target="_blank" className="button">
              {link.platform}
            </a>
          );
        })}
      </section>
    </div>
  );
}

export default Profile;
