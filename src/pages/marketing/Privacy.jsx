import React from 'react'
import { motion } from 'framer-motion'
import Logo from '../../components/marketing/Logo'
import '../../styles/marketing/Legal.css'

export default function Privacy() {
  return (
    <main className="legal-page">
      <div className="container">
        <motion.article
          className="legal-card"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="legal-badge">LEGAL &amp; PRIVACY</span>
          <h1>Privacy Policy</h1>
          <p className="updated">Last Updated: Sep 2026</p>

          <div className="legal-content">
            <p>
              This privacy policy applies to your use of the Entro Labs Website located at{' '}
              <a href="https://entrolabs.com/" target="_blank" rel="noreferrer">
                https://entrolabs.com/
              </a>{' '}
              and Mobile Apps developed by Entro Labs IT Solutions, but does not apply to any third party sites that may be linked to them, or any relationships you may have with the businesses listed on Entro Labs.
            </p>

            <p>
              The terms "we", "us", and "Entro Labs" refer to Entro Labs IT solutions and the terms "you" and "your" refer to you, as a user of Entro Labs App. The term "personal information" means information that you provide to us which personally identifies you to be contacted or identified, such as your name, phone number, email address, and any other data that is tied to such information.
            </p>

            <p>
              <strong>Note:</strong> This Privacy policy and User conditions apply to all the Web Applications and Mobile apps developed by Entro Labs IT solutions.
            </p>

            <div className="table-responsive">
              <table className="privacy-table">
                <thead>
                  <tr>
                    <th style={{ width: '40px' }}>#</th>
                    <th>App Icon</th>
                    <th>App Name</th>
                    <th>App Play Store URL</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1.</td>
                    <td style={{ verticalAlign: 'middle' }}>
                      <div className="app-icon-wrapper">
                        <img src="/entrolabs.png" alt="Entro Labs App" style={{ height: '24px', display: 'block', filter: 'brightness(0)' }} />
                      </div>
                    </td>
                    <td><strong>Entro Labs</strong></td>
                    <td>
                      <a href="https://play.google.com/store/apps/details?id=com.entrolabs" target="_blank" rel="noreferrer">
                        https://play.google.com/store/apps/details?id=com.entrolabs
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <section>
              <h2>I. Information we collect and how we use it</h2>
              <p>
                We use commercially reasonable efforts to ensure that the collection of personal information is limited to that which is necessary to fulfill the purposes identified below. If we use your information in a manner different than the purpose for which it is collected, then we will ask you for your consent prior to such use.
              </p>

              <h3>Account information</h3>
              <p>
                If you create an account to take advantage of the full range of services offered on Entro Labs, we ask for and record personal information such as your name and email address. We use your email address to send you updates, news, and newsletters (if you willingly subscribe to the newsletter during signup, or anytime after sign up) and contact you on behalf of other users (such as other users who send you compliments, personal messages, or favorite reviews).
              </p>

              <h3>Submissions</h3>
              <p>
                We store and may publicly display your submissions in order to provide the services that we offer. When we display your submissions, we do so together with your account name (first name and last initial). The term "submissions" refers to the information that you submit or post to Entro Labs for public display, such as business ratings, reviews, photos, compliments, and the information that you display as part of your account profile.
              </p>

              <h3>Feedback</h3>
              <p>
                If you contact us to provide feedback, register a complaint, or ask a question, we will record any personal information and other content that you provide in your communication so that we can effectively respond to your communication.
              </p>

              <h3>Activity</h3>
              <p>
                We record information relating to your use of Entro Labs, such as the searches you undertake, the pages you view, your browser type, IP address, requested URL, referring URL, and timestamp information. We use this type of information to administer Entro Labs and provide the highest possible level of service to you. We also use this information in the aggregate to perform statistical analyses of user behavior and characteristics in order to measure interest in and use of the various areas of Entro Labs. You cannot be identified from this aggregate information.
              </p>

              <h3>Cookies</h3>
              <p>
                We send cookies to your computer in order to uniquely identify your browser and improve the quality of our service. The term "cookies" refers to small pieces of information that a website sends to your computer's hard drive while you are viewing the site. We may use both session cookies (which expire once you close your browser) and persistent cookies (which stay on your computer until you delete them). Persistent cookies can be removed by following your browser help file directions. If you choose to disable cookies, some areas of Entro Labs may not work properly or at all. Entro Labs uses third party tools, who may collect anonymous information about your visits to Entro Labs using cookies, and interaction with Entro Labs products and services. Such third parties may also use information about your visits to Entro Labs products and services and other web sites to target advertisements for Entro Labs's products and services. No PII is collected or used in this process. These third parties do not know or have access to the name, phone number, address, email address, or any personally identifying information about Entro Labs's users. Entro Labs users can opt-out of sharing this information with third parties by deactivating cookies, the process of which varies by browser to browser. Please refer to the help file of your browser to understand the process of deactivating Cookies on your browser.
              </p>

              <h3>Enforcement</h3>
              <p>
                We may use the information we collect in connection with your use of Entro Labs (including your personal information) in order to investigate, enforce, and apply our Terms of Service and Privacy Policy.
              </p>
            </section>

            <section>
              <h2>II. Transfer of information</h2>
              <p>
                We may distribute your submissions to third parties, as permitted pursuant to our Terms of Service. The third parties may in turn publicly display or publish your submissions in connection with their own websites and media platforms. When we distribute your submissions to third parties, we typically include your account name (but not your personal information unless you include your personal information in your submissions).
              </p>
              <p>
                We may share your personal information with third parties to provide you with services that we offer through Entro Labs, conduct quality assurance testing, facilitate creation of accounts, provide technical and customer support, or provide specific services, such as synchronization of your contacts with other software applications, in accordance with your instructions. These third parties are required not to use your personal information other than to provide the services requested by you.
              </p>
              <p>
                We may share your personal information with our parent company, subsidiaries, joint ventures, or other companies under a common control (collectively, "Affiliates") that we may have now or in the future, in which case we will require them to honor this Privacy Policy. If another company acquires our company or our assets, that company will possess your personal information, and will assume the rights and obligations with respect to that information as described in this Privacy Policy.
              </p>
              <p>
                We may disclose your personal information to third parties in a good faith belief that such disclosure is reasonably necessary to (a) take action regarding suspected illegal activities; (b) enforce or apply our Terms of Service and Privacy Policy; (c) comply with legal process, such as a search warrant, subpoena, statute, or court order; or (d) protect our rights, reputation, and property, or that of our users, affiliates, or the public. Please note that we are not required to question or contest the validity of any search warrant, subpoena or other similar governmental request that we receive.
              </p>
              <p>
                We may disclose information in the aggregate to third parties relating to user behavior in connection with actual or prospective business relationship with those third parties, such as advertisers and content distributors. For example, we may disclose the number of users that have been exposed to, or clicked on, advertising banners.
              </p>
            </section>

            <section>
              <h2>III. Others' information</h2>
              <p>
                You may choose to provide us with another person's e-mail address so that person may be invited to create an account on this website and become your friend. We use this information to contact and, if necessary, remind that person about the invitation. By providing us with another person's e-mail address, you represent to us that you have obtained the consent of the person concerned as regards such disclosure to us of their personal information. All invitees are provided with the option not to receive further invitations. We may disclose such information if required to do so in order to comply with legal process, as described above.
              </p>
            </section>

            <section>
              <h2>IV. Links</h2>
              <p>
                Entro Labs may contain links to third party websites to which we have no affiliation. Except as set forth herein, we do not share your personal information with those third parties, and are not responsible for their privacy practices. We suggest you read the privacy policies on all such third party websites.
              </p>
            </section>

            <section>
              <h2>V. Controlling your personal data</h2>
              <p>
                To the extent you include personal information in your submissions (such as a photo of yourself), third parties may be able to identify you, associate you with your user account, and contact you. Third parties can also associate you with your user account using the member lookup feature on Entro Labs, but only if the third party already knows your full name and you include information in your submission that allows the third party to distinguish you from other users who might share the same full name. Please do not include information in your submissions that you expect to keep private. In addition, you can reduce the risk of being personally identified by choosing a fictitious account name, though doing so could detract from the credibility of your submissions.
              </p>
              <p>
                As a registered Entro Labs user, you can modify some of your personal information and your privacy preferences by accessing the "Account" section of this website. For example, you may choose not to receive e-mail solicitations from Entro Labs by accessing the "Account" tab on Entro Labs (after signing in) and updating your newsletter/notification settings.
              </p>
            </section>

            <section>
              <h2>VI. Security</h2>
              <p>
                Your account is password protected. We use industry standard measures to protect the personal information that is stored in our database. We limit the access to your personal information to those employees and contractors who need access to perform their job function, such as our customer service personnel. If you have any questions about the security on Entro Labs, please contact us. Although we take appropriate measures to safeguard against unauthorized disclosures of information, we cannot assure you that your personal information will never be disclosed in a manner that is inconsistent with this Privacy Policy.
              </p>
              <p>
                You hereby acknowledge that Entro Labs is not responsible for any intercepted information sent via the internet, and you hereby release us from any and all claims arising out of or related to the use of intercepted information in any unauthorized manner.
              </p>
            </section>

            <section>
              <h2>VII. E-mails and opt-out</h2>
              <p>
                You may opt-out of receiving any messages or newsletters from us by changing your notification settings under the "Account" tab after you log on to Entro Labs. Unregistered users who receive e-mails from us may also opt-out of receiving further e-mails by following the instructions contained in our e-mails. Despite your indicated e-mail preferences, we may send you notices of any updates to our Terms of Use or Privacy Policy.
              </p>
            </section>

            <section>
              <h2>VIII. Terms and modifications to this Privacy Policy</h2>
              <p>
                We may modify this Privacy Policy at any time, and we will post any new versions on this page. If we make any material changes in the way we use your personal information, we will notify you by sending an e-mail to the last e-mail address you provided to us and/or by prominently posting notice of the changes on our website. Any such changes will be effective upon the earlier of thirty (30) calendar days following our dispatch of an e-mail notice to you or thirty (30) calendar days following our posting of notice of the changes on our website. These changes will be effective immediately for new users of Entro Labs. Please note that at all times you are responsible for updating your personal information to provide us with your most current e-mail address. In the event that the last e-mail you have provided us is not valid, or for any reason is not capable of delivering to you the notice described above, our dispatch of the e-mail containing such notice will nonetheless constitute effective notice of the changes described in the notice. In any event, changes to this Privacy Policy may affect our use of personal information that you provided us prior to our notification to you of the changes. If you do not wish to permit changes in our use of your personal information, you must notify us prior to the effective date of the changes that you wish to deactivate your account with us. Continued use of Entro Labs following notice of such changes shall indicate your acknowledgement of such changes and agreement to be bound by the terms and conditions of such changes.
              </p>
            </section>

            <section>
              <h2>IX. Dispute resolution</h2>
              <p>
                If you believe that Entro Labs has not adhered to this Privacy Policy, you may contact Entro Labs via our Contact page and describe in as much detail as possible the ways in which you believe the Privacy Policy has not been complied with. We will investigate your complaint promptly.
              </p>
            </section>

            <section>
              <h2>X. Contacting the website and access to your personal information</h2>
              <p>
                Upon written request, subject to certain exceptions, Entro Labs will inform you of the existence, use, and disclosure of your personal information and will give you access to that information. Access requests should be sent to our Privacy Officer, using the contact information above. When requesting access to your personal information, we may request specific information from you to enable us to confirm your identity and right to access, as well as to search for and provide the personal information that we hold about you. We may charge you a fee to access your personal information to cover our costs; however, we will advise you of any fee in advance, which will be no more than any maximum fee prescribed by law.
              </p>
              <p>
                If you have any questions about this Privacy Policy, you can contact us using the contact information listed above.
              </p>
            </section>

            <section>
              <h2>Data Protection & Privacy Policy</h2>
              <p>
                This Privacy Policy describes our policies and procedures on the data collection, use and disclosure of user information and data protection.
              </p>
              <p>
                The App abides by the following principles while handling the information:
              </p>
              <ul>
                <li>We respect the privacy of our users and are committed to protecting any information that we may receive while accessing this application either via web or mobile. We collect the information only in accordance with the Information Technology Act 2000 and other laws which relate to the processing of the information and have taken all necessary and reasonable measures to protect and handle the same in a safe and responsible manner in accordance with the terms and conditions of this policy. This Privacy Policy is devised to help the users feel more confident about the privacy and security of the information. We do not automatically capture any specific personal information from the users without their consent.</li>
                <li>We are duly bound by the laws, regulations, rules, circulars, notifications etc., as governed by the Govt. of India. This Privacy Policy is applicable to all users of this application.</li>
                <li>By accessing this application the users agree to be bound by the terms and conditions of this privacy policy. This privacy policy sets out the details of the information collected, the manner in which information is collected, by whom as well as the purposes for which it is used. However, every effort has been made to provide accurate and reliable information.</li>
                <li>We give users meaningful choices over the use of the information, as applicable.</li>
              </ul>

              <h3>Information Collected & the Manner of Collection:</h3>
              <ul>
                <li>All the master data is used only from the available digital data from Entro Labs.</li>
                <li>The above mentioned data is used only for the intended purpose in-line with the department’s i.e. Entro Labs objectives and is not used for any other purposes.</li>
                <li>No personal information is being collected / used as part of this solution without user’s consent.</li>
              </ul>

              <h3>Passwords:</h3>
              <p>The Passwords are encrypted and stored.</p>

              <h3>Transactional Information & Permissions:</h3>
              <p>
                <div>
                  To provide features of the solution in line with the product’s objectives, we may, with the user’s prior permission, access the device’s camera to enable users to upload images as part of their responsibilities. We may also collect the user’s location information for purposes including attendance verification, timekeeping, and location-tracking functionality within the Mobile App.
                </div>
                <br />
                <div>
                  When an employee clocks in, Entro Labs may collect location information periodically during the employee’s active attendance session for attendance verification and live location tracking, as configured by the Subscriber (employer), until the employee clocks out or the attendance session is otherwise closed in accordance with the applicable attendance policy.
                </div>
                <br />
                <div>
                  Location information may include the device’s latitude and longitude, location accuracy, and the date and time associated with the location event. Location collection may continue when the Mobile App is running in the background during an active attendance session, where the required device permissions and operating-system capabilities permit such collection.
                </div>
                <br />
                <div>
                  Employees may control location permissions for the Mobile App through their device’s operating-system settings. Disabling or restricting location access may affect the availability of location-dependent attendance and tracking features configured by their employer.
                </div>
                <br />
                <div>
                  Location information may be collected, stored, and processed by Entro Labs and its authorized service providers, including mapping or location-service providers where required to provide the relevant functionality. Such information will be used for the purposes described above and in accordance with the applicable privacy policy and the employer’s configured policies.
                </div>
                <br />
                <div>
                  No other mobile-device features are accessed or required for use of the application except where specifically described and permission is requested.
                </div>
                {/* To provide features of the solution in-line with the product’s objectives, we may collect, that too with the user’s prior permission, Information regarding their location and access to device's camera for enabling them to upload the images as part of fulfilling the responsibilities with the exact location where such responsibilities are performed. No other mobile device feature is accessed or required for usage of the app. */}
              </p>

              <h3>Data Privacy & Protection:</h3>
              <ul>
                <li>The App is equipped with standard security features to protect the confidentiality and security of the information.</li>
                <li>Data is encrypted in transit as well as at rest and stored in encrypted format within Entro Labs environment and is used only for the intended purpose.</li>
                <li>All sensitive data is masked.</li>
                <li>Role based access is provided (ACLS) to the Data by the App.</li>
              </ul>

              <h3>Secure the Data-in-transit:</h3>
              <p>
                Any information that is transmitted between the mobile app and server is protected by using SSL against privacy leaks and data theft. This ensures that user data is protected with strict security measures. The communication protocol is encrypted by Transport Layer Security (TLS). TLS and Secure Socket Layer (SSL) are cryptographic protocols that ensure data privacy over various communication channels.
              </p>

              <h3>Use of Information:</h3>
              <ul>
                <li>We may disclose user information as required by law, such as to comply with a subpoena, or legal / administrative process.</li>
                <li>This information / Data is retained by Entro Labs, as per its requirement.</li>
              </ul>

              <h3>Rights:</h3>
              <p>If any of the users no longer wish to use the App, such users are free to delete the App.</p>

              <h3>User Consent:</h3>
              <p>
                By using this application, users are consenting to the processing of the information as set forth in this Privacy Policy now and which may be amended from time to time in-line with Entro Labs’s objectives with prior approvals.
              </p>

              <h3>Misuse by Non-Targeted Users:</h3>
              <p>
                The application is meant for use by the targeted audience only. Misuse by non-targeted users should be prevented by owner of the device, i.e., mobile, computer and/or any internet connected device.
              </p>

              <h3>Policy:</h3>
              <p>This Privacy Policy may be revised from time to time.</p>

              <h3>Push Notifications / Alerts:</h3>
              <p>
                We may send the users push notifications/ alerts from time to time regarding their account or the updates in line with the product needs and objectives. If any of the users wish to opt-out from receiving these types of communications, such users may turn them off in their respective device’s settings.
              </p>

              <h3>Queries / Grievance:</h3>
              <p>
                For any concerns or questions in relation to this privacy policy, such concerns/queries may be submitted through our Contact page.
              </p>
            </section>
          </div>
        </motion.article>
      </div>
    </main>
  )
}
