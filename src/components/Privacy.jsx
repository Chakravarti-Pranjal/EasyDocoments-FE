import React from "react";
import { Link } from "react-router-dom";

const Privacy = () => {
  window.scrollTo({ top: 0, behavior: "auto" });
  return (
    <div className="w-full font-[inter]">
      <div className="shadow-xl max-w-4xl mx-auto my-1 border">
        <div className=" p-2 text-black  text-base  bg-white text-center pt-8">
          <p className="m-0 p-0 font-normal ">
            <span className="text-3xl leading-8 font-bold ">
              Privacy Policy of Easy Docoments
            </span>
          </p>
        </div>

        <div className=" p-2 text-black  text-base bg-white text-center ">
          <p className="m-0 p-0 font-normal ">
            <span className="text-lg leading-6 font-bold ">Last Updated:</span>
            <span className="text-lg leading-6 mx-1">23/08/2024</span>
          </p>
        </div>

        <div className=" p-2 text-black  text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 ">
            Easy Docoments ("we," "us," or "our") is committed to protecting
            your privacy. This Privacy Policy outlines how we collect, use,
            disclose, and protect your information when you use our PDF editor
            and reader application ("Easy Docoments"). By using Easy Docoments,
            you agree to the terms outlined in this Privacy Policy.
          </p>
        </div>

        <div className=" p-2 text-black  text-base bg-white text-left max-w-3xl mx-auto  ">
          <p className="m-0 p-0 text-xl leading-7 font-bold ">
            1. No Data Collection During PDF Editing
          </p>
        </div>

        <div className=" p-2 text-black  text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-lg leading-6 font-semibold ">
            1.1 PDF Editing and Viewing
          </p>
          <p className="m-0 p-0 ">
            When you use Easy Docoments to view, edit, or manage your PDF files,
            we do not collect, access, or store any of your data. All actions
            you perform on your PDFs, including merging, splitting, reordering,
            converting, adding images or signatures, and any other editing
            functions, are executed locally on your device. Your documents and
            the content within them remain entirely private and are not
            transmitted to our servers or any third-party services.
          </p>
        </div>

        <div className=" p-2 text-black  text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-lg leading-6 font-semibold ">
            1.2 Offline Usage
          </p>
          <p className="m-0 p-0 ">
            Easy Docoments is designed to function offline, ensuring that you
            can edit your PDFs without any internet connection. This further
            ensures that your data remains on your device and is not shared or
            uploaded anywhere.
          </p>
        </div>

        <div className=" p-2 text-black  text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-xl leading-7 font-bold ">
            2. Survey Participation and Data Collection
          </p>
        </div>

        <div className=" p-2 text-black  text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-lg leading-6 font-semibold ">
            2.1 Introduction to Surveys
          </p>
          <p className="m-0 p-0 ">
            As part of our commitment to enhancing user experience and providing
            value, Easy Docoments offers users the opportunity to participate in
            optional surveys within the app. These surveys are a separate
            feature from the PDF editor and viewer functionalities.
            Participation in these surveys is entirely voluntary, and users who
            choose to participate may be eligible to earn rewards, such as
            monetary compensation via PayPal.
          </p>
        </div>

        <div className=" p-2 text-black  text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-lg leading-6 font-semibold ">
            2.2 Types of Data Collected in Surveys
          </p>
          <p className="m-0 p-0 ">
            If you choose to participate in a survey, we may collect certain
            information necessary for the survey and reward distribution,
            including:
          </p>
          <ul className="list-disc pl-6 ">
            <li className="m-0 p-0 text-base ">
              Survey Responses: Your answers to the survey questions, which may
              include opinions, preferences, and other information relevant to
              the survey topic.
            </li>
            <li className="m-0 p-0 text-base ">
              Personal Information: If required for reward distribution, we may
              collect personal information such as your email address and PayPal
              account details. This information is collected solely for the
              purpose of verifying your participation and distributing rewards.
            </li>
          </ul>
        </div>

        <div className=" p-2 text-black font-sans text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-xl font-semibold ">
            2.3 Use of Survey Data
          </p>
          <p className="m-0 p-0 ">
            The data collected during survey participation is used for the
            following purposes:
          </p>
          <ul className="list-disc pl-6 ">
            <li className="text-base mb-2 ">
              <p className="m-0 p-0 ">
                <span className="font-bold ">Survey Analysis:</span>
                <span>
                  {" "}
                  To gain insights into user preferences, behaviors, and
                  opinions, helping us improve our products and services.
                </span>
              </p>
            </li>
            <li className="text-base mb-2 ">
              <p className="m-0 p-0 ">
                <span className="font-bold ">Reward Verification:</span>
                <span>
                  {" "}
                  To ensure that survey responses are genuine and that
                  participants meet the eligibility criteria for rewards.
                </span>
              </p>
            </li>
            <li className="text-base mb-2">
              <p className="m-0 p-0 ">
                <span className="font-bold ">Reward Distribution:</span>
                <span>
                  {" "}
                  To process payment through PayPal for users who qualify for
                  rewards based on their survey participation.
                </span>
              </p>
            </li>
          </ul>
        </div>

        <div className=" p-2 text-black font-sans text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-xl font-semibold ">
            2.4 Review and Verification Process
          </p>
          <p className="m-0 p-0 ">
            We conduct a thorough review of survey responses to verify their
            authenticity. This process may take up to one month, after which
            eligible rewards are processed and deposited into the participant's
            PayPal account.
          </p>
        </div>

        <div className=" p-2 text-black font-sans text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-lg font-semibold ">
            2.5 Data Retention for Surveys
          </p>
          <p className="m-0 p-0 ">
            Survey data is retained only for as long as necessary to complete
            the review and reward process, typically up to one month. Afterward,
            the data may be anonymized for statistical purposes or deleted.
          </p>
        </div>

        <div className=" p-2 text-black font-sans text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-xl font-bold ">3. Data Security</p>
        </div>

        <div className=" p-2 text-black font-sans text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-lg font-semibold ">
            3.1 PDF Editing Data Security
          </p>
          <p className="m-0 p-0 ">
            Since Easy Docoments does not collect or store your PDF data, your
            documents remain secure on your device. You are solely responsible
            for managing and protecting your documents.
          </p>
        </div>

        <div className=" p-2 text-black font-sans text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-lg font-semibold  ">
            3.2 Survey Data Security
          </p>
          <p className="m-0 p-0 ">
            Survey data, including responses and personal information, is{" "}
            <span className="font-semibold ">encrypted</span> and securely
            stored during the review process. We implement industry-standard
            security measures to protect your data from unauthorized access,
            disclosure, alteration, or destruction.
          </p>
        </div>

        <div className=" p-2 text-black font-sans text-base bg-white text-left max-w-3xl mx-auto ">
          <div className="mb-4 text-black font-sans text-base bg-white text-left max-w-3xl mx-auto ">
            <p className="m-0 p-0 text-xl font-bold ">4. Your Rights</p>
          </div>
          <p className="m-0 p-0 text-lg font-semibold ">
            4.1 Access and Correction
          </p>
          <p className="m-0 p-0 ">
            You have the right to access and correct any personal information
            collected during survey participation. If you believe any
            information is incorrect, please contact us to request a correction.
          </p>
        </div>

        <div className=" p-2 text-black font-sans text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-lg font-semibold ">4.2 Data Deletion</p>
          <p className="m-0 p-0 ">
            You have the right to request the deletion of your survey data at
            any time. If you wish to{" "}
            <span className="font-semibold ">delete</span> your survey data,
            please contact us through the app or via our website.
          </p>
        </div>

        <div className=" p-2 text-black font-sans text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-lg font-semibold ">4.3 Opt-Out</p>
          <p className="m-0 p-0 ">
            Participation in surveys is{" "}
            <span className="font-semibold ">entirely voluntary</span>. If you
            do not wish to <span className="  font-semibold ">participate</span>{" "}
            in surveys, you can simply choose not to engage with this feature.
            PDF editing and viewing remain unaffected by your choice to{" "}
            <span className="font-semibold">participate</span> in surveys.
          </p>
        </div>

        <div className=" p-2 text-black font-sans text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-xl font-bold mb-3">
            5. Children's Privacy
          </p>
          <p className="m-0 p-0 ">
            Easy Docoments is not intended for use by children under the age of
            13. We do not knowingly collect personal information from children.
            If you believe that we have inadvertently collected information from
            a child under 13, please contact us so we can{" "}
            <span className="font-semibold">delete</span> the information
            promptly.
          </p>
        </div>

        <div className=" p-2 text-black font-sans text-base bg-white text-left max-w-3xl mx-auto ">
          <p className="m-0 p-0 text-xl font-bold mb-3">
            6. Changes to This Privacy Policy
          </p>
          <p className="m-0 p-0 ">
            We may update this Privacy Policy from time to time to reflect
            changes in our practices or for other operational, legal, or
            regulatory reasons. We will{" "}
            <span className="font-semibold">notify you</span> of any significant
            changes by posting the new Privacy Policy within the app or on our
            website. Your continued use of Easy Docoments after any changes to
            this Privacy Policy will{" "}
            <span className="font-semibold">constitute</span> your acceptance of
            such changes.
          </p>
        </div>

        <div className=" p-2 text-black font-sans text-base bg-white text-left max-w-3xl mx-auto pb-20">
          <p className="m-0 p-0 text-xl font-bold mb-3">7. Contact Us</p>
          <ul className="list-disc pl-6 ">
            <li className="m-0 p-0 text-base ">
              <span className="font-bold ">Email:</span>
              <a
                href="mailto: easydocoments@gmail.com"
                className="mx-1 cursor-pointer"
              >
                easydocoments@gmail.com
              </a>
            </li>
            <li className="m-0 p-0 text-base ">
              <span className="font-bold ">Website:</span>{" "}
              <a href="https://easydocoments.com/" className="mx-1">
                https://easydocoments.com/
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
