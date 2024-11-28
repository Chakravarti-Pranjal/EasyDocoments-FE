import React, { useEffect } from "react";
import { analytics, logEvent } from "../Firebase";
import { useEffect } from "react";

const TermCondition = () => {
  window.scrollTo({ top: 0, behavior: "auto" });

  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "Termcondtion.web"); // Correct usage of logEvent
  }, []);
  return (
    <>
      <div className="flex justify-center items-start p-4 w-full bg-[#efefef] font-[inter]">
        <div className=" mx-auto max-w-4xl p-6 bg-white lg:px-20 ">
          <h1 className="text-3xl text-center  font-bold text-black mb-10">
            Survey Participation Terms and Conditions
          </h1>

          <div className="">
            <div className="space-y-4">
              <p className="text-base  text-black  ">
                <span className="font-semibold text-lg">1. Eligibility</span>
                <br />
                By participating in the surveys offered through Easy Docoments,
                you agree to these Terms and Conditions. Participation is
                voluntary, and you must be at least 18 years old or the age of
                majority in your jurisdiction to participate.
              </p>

              <p className="text-base  text-black  ">
                <span className="font-semibold text-lg">
                  2. Survey Participation
                </span>
                <br />
                Users can participate in surveys to earn monetary rewards. To
                ensure the integrity of the survey results, we require that all
                responses be accurate, honest, and provided in good faith.
              </p>

              <p className="text-base  text-black  ">
                <span className="font-semibold text-lg">
                  3. Data Collection
                </span>
                <br />
                When you participate in a survey, we collect your responses and
                other relevant data necessary to administer the rewards program.
                This data is used to verify your participation and to process
                your reward. We do not access or store the content of your PDFs
                unless explicitly required for specific features.
              </p>

              <p className="text-base  text-black  ">
                <span className="font-semibold text-lg">4. Review Process</span>
                <br />
                To maintain the quality and authenticity of survey responses, we
                conduct a thorough review of each participant’s survey data.
                This review process can take up to{" "}
                <span className="font-semibold">one month</span> from the date
                of your survey submission. During this time, we will verify that
                your responses are not fraudulent and that the survey was
                completed properly.
              </p>

              <p className="text-base  text-black  ">
                <span className="font-semibold text-lg">
                  5. Reward Redemption
                </span>
                <br />
                After successfully completing the review process, you will be
                eligible to redeem your reward. The reward will be deposited
                into your PayPal account within 7 business days after
                verification is complete. Please ensure that your PayPal account
                information is accurate and up to date.
              </p>

              <p className="text-base  text-black  ">
                <span className="font-semibold text-lg">
                  6. Disqualification
                </span>
                <br />
                If your survey responses are found to be fraudulent, incomplete,
                or otherwise invalid during the review process, you may be
                disqualified from receiving the reward. Easy Docoments reserves
                the right to disqualify any participant who violates these Terms
                and Conditions.
              </p>

              <p className="text-base  text-black  ">
                <span className="font-semibold text-lg">
                  7. Modifications to the Terms
                </span>
                <br />
                Easy Docoments reserves the right to modify or update these
                Terms and Conditions at any time. Any changes will be
                communicated through the app, and continued participation in
                surveys after changes are made constitutes acceptance of the new
                terms.
              </p>

              <p className="text-base  text-black  ">
                <span className="font-semibold text-lg">
                  8. Limitation of Liability
                </span>
                <br />
                Easy Docoments is not responsible for any technical issues,
                payment processing delays, or other factors outside of our
                control that may affect your ability to participate in surveys
                or receive rewards.
              </p>

              <p className="text-base  text-black  ">
                <span className="font-semibold text-lg">
                  9. Contact Information
                </span>
                <br />
                If you have any questions or concerns about these Terms and
                Conditions, please contact our support team through the app or
                via our website.
              </p>
            </div>

            <div className="">
              <h4 className=" font-bold text-3xl  text-black mt-16 mb-4">
                Acceptance of Terms
              </h4>
              <p className="text-base text-black">
                By downloading, installing, or using Easy Docoments, you agree
                to be bound by these Terms and Conditions. If you do not agree
                to these terms, you must not use the application.
              </p>

              <h4 className="font-bold text-lg text-black mt-4">
                License Grant
              </h4>
              <p className="text-base text-black">
                Easy Docoments grants you a non-exclusive, non-transferable,
                limited license to use the app on your device in accordance with
                these Terms and Conditions.
              </p>

              <h4 className="text-lg font-bold text-black mt-4">
                Use of the Application
              </h4>
              <ul className="list-disc pl-6 text-base text-black ">
                <li>
                  <span className="font-bold">Permitted Use:</span>
                  You may use Easy Docoments to view, edit, and manage PDF files
                  on your device.
                </li>
                <li>
                  <span className="font-bold ">Prohibited Use:</span>
                  You may not use Easy Docoments for any illegal or unauthorized
                  purpose. You must not, in the use of the app, violate any laws
                  in your jurisdiction.
                </li>
              </ul>

              <h4 className="text-lg font-bold text-black mt-4">
                User Content
              </h4>
              <ul className="list-disc pl-6 text-base text-black ">
                <li>
                  <span className="font-semibold ">Ownership:</span>
                  You retain all rights to the content you create, edit, or
                  store using Easy Docoments. We do not claim ownership of your
                  content.
                </li>
                <li>
                  <span className="font-semibold ">Responsibility:</span>
                  You are solely responsible for the content you create, edit,
                  or store using Easy Docoments. This includes ensuring that
                  your use of the content does not violate any third-party
                  rights.
                </li>
              </ul>

              <h4 className="text-lg font-bold  mt-4">Data Privacy</h4>
              <ul className="list-disc pl-6  ">
                <li className="mb-2">
                  <strong className="font-semibold text-base ">
                    Collection of Data:
                  </strong>
                  <span className="text-base">
                    Easy Docoments collects minimal data necessary for the app's
                    functionality, such as basic usage statistics and crash
                    reports. We do not access or store the content of your PDFs
                    unless explicitly required for specific features.
                  </span>
                </li>
                <li className="mb-2">
                  <strong className="font-semibold text-base ">Surveys:</strong>
                  <span className="text-base ">
                    If you participate in surveys, additional data may be
                    collected to administer rewards. See our Survey
                    Participation Terms and Conditions for more details.
                  </span>
                </li>
                <li className="mb-2">
                  <strong className="font-bold text-base ">
                    Third-Party Services:
                  </strong>
                  <span className="text-base">
                    Easy Docoments may integrate with third-party services for
                    additional functionality (e.g., cloud storage). Your use of
                    these services is governed by their respective terms and
                    privacy policies.
                  </span>
                </li>
              </ul>

              <h4 className="text-lg font-bold  mt-4">
                Modifications to the Application
              </h4>
              <p className="text-base ">
                Easy Docoments reserves the right to modify, suspend, or
                discontinue, temporarily or permanently, the app or any service
                to which it connects, with or without notice and without
                liability to you.
              </p>

              <h4 className="text-lg font-bold  mt-4">Intellectual Property</h4>
              <p className="text-base">
                All intellectual property rights in the app, including but not
                limited to software, trademarks, and logos, are owned by Easy
                Docoments or its licensors. You are granted no right or license
                to use any intellectual property other than as expressly
                provided in these Terms and Conditions.
              </p>

              <h4 className="text-xl font-bold text-black  mt-4">
                Limitation of Liability
              </h4>
              <ul className="list-disc pl-8  text-base text-gray-700 ">
                <li className="mb-2">
                  <strong className="font-bold text-base">No Warranty:</strong>
                  <span className="text-base">
                    {" "}
                    Easy Docoments is provided on an "as is" and "as available"
                    basis, without warranties of any kind, either express or
                    implied.
                  </span>
                </li>
                <li className="mb-2">
                  <strong className="font-bold text-base">Limitation:</strong>
                  <span className="text-base">
                    {" "}
                    To the fullest extent permitted by law, Easy Docoments shall
                    not be liable for any indirect, incidental, special,
                    consequential, or punitive damages, or any loss of profits
                    or revenues, whether incurred directly or indirectly, or any
                    loss of data, use, goodwill, or other intangible losses,
                    resulting from your use of the app.
                  </span>
                </li>
              </ul>

              <h4 className="text-xl font-bold text-black  mt-4">
                Termination
              </h4>
              <ul className="list-disc pl-8  text-base text-gray-700 ">
                <li className="mb-2">
                  <strong className="font-bold text-base">
                    Termination by You:
                  </strong>
                  <span className="text-base">
                    {" "}
                    You may terminate these Terms and Conditions by
                    discontinuing the use of Easy Docoments and deleting the app
                    from your device.
                  </span>
                </li>
                <li className="mb-2 ">
                  <strong className="font-bold text-base  ">
                    Termination by Us:
                  </strong>
                  <span className="text-base">
                    {" "}
                    We may terminate or suspend access to Easy Docoments at any
                    time, with or without notice, for conduct that violates
                    these Terms and Conditions or is harmful to other users, us,
                    or third parties.
                  </span>
                </li>
              </ul>

              <h4 className="text-xl font-bold text-black  mt-4">
                Governing Law
              </h4>
              <p className="text-base text-gray-700  ">
                These Terms and Conditions are governed by and construed in
                accordance with the laws of [Your Country/State], without regard
                to its conflict of law principles.
              </p>

              <h4 className="text-xl font-bold text-black mt-4">
                Changes to Terms
              </h4>
              <p className="text-base text-gray-700  ">
                Easy Docoments reserves the right to change these Terms and
                Conditions at any time. We will notify you of any significant
                changes via the app or other means. Your continued use of the
                app following any changes signifies your acceptance of the new
                terms.
              </p>

              <h4 className="text-xl font-bold text-black  mt-4">
                Contact Information
              </h4>
              <p className="text-base text-gray-700 ">
                For any questions about these Terms and Conditions, please
                contact us at: <br /> A-1, Second floor, Sector 59, Noida UP
                201301 <br /> <span className="font-semibold">Email : </span>
                <a href="mailto:easydocoments@gmail.com">
                  easydocoments@gmail.com
                </a>
                <br /> <span className="font-semibold">Phone : </span>
                <a href="tel: +91 9810666080">+91 9810666080</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermCondition;
