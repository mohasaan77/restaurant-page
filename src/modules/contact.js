function createContactPage() {
    const contactContainer = document.createElement("div");
    contactContainer.id = "contact-container";

    contactContainer.innerHTML = `
        <h2>Contact Us</h2>

        <h2>The Olive Table</h2>

        <div class="contact-content">
            <div class="contact-item">
                <h3>Address</h3>
                <p>42 Garden Street, Downtown<br>Budapest, Hungary</p>
            </div>

            <div class="contact-item">
                <h3>Phone</h3>
                <p>+36 20 418 1210</p>
            </div>

            <div class="contact-item">
                <h3>Email</h3>
                <p>contact@theolivetable.com</p>
            </div>

            <div class="contact-item">
                <h3>Opening Hours</h3>
                <p>Monday - Thursday: 11:00 - 22:00</p>
                <p>Friday - Saturday: 11:00 - 23:30</p>
                <p>Sunday: 12:00 - 00:00</p>
            </div>
        </div>
    `;

    return contactContainer;
}

export default createContactPage;
