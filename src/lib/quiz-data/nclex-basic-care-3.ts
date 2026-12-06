import type { TestBank } from "./types";

export const basicCarePracticeTest3: TestBank = {
  id: "test-practice-3",
  title: "Basic Care and Comfort — Test Practice 3",
  description:
    "65 NCLEX-RN Basic Care and Comfort questions covering single-choice, select-all-that-apply, and ordered-response items with per-option rationales.",
  questions: [
    {
      id: "bcc3-q1",
      type: "single",
      question:
        'A 55-year-old client on a medical-surgical unit has just received a diagnosis of pancreatic cancer. The client says to the nurse, "Is this disease going to kill me?" What is the best response by the nurse?',
      choices: [
        '"Hearing this diagnosis must have been difficult for you. What are your thoughts?"',
        '"We will do everything possible to prevent this from happening."',
        '"Well, we\'re all going to die sometime."',
        '"You should concentrate on getting better rather than thinking about death."',
      ],
      answer: 0,
      choiceRationales: [
        "See General Rationale below — this therapeutic response acknowledges the distressing diagnosis and invites the client to share thoughts and feelings.",
        "This response attempts to give reassurance but does not address the client's thoughts and concerns.",
        "This is a very trite response and will close down any opportunity for further discussion.",
        "This response gives advice to the client and is non-therapeutic; it does not acknowledge the client's current concerns.",
      ],
      rationale:
        'The stress of receiving a life-threatening diagnosis often causes clients to feel very vulnerable. There is a tendency to keep feelings and concerns closed off; clients may not be able to express how distressed they feel or find the right words to express feelings and concerns. In asking, "Is this disease going to kill me?," the client is most likely not looking for a direct "yes" or "no" answer. This would immediately close off the conversation and create a missed opportunity for a meaningful engagement and communication with the nurse. It is more likely that this question is being asked to provide an opening for further discussion about the meaning of this devastating diagnosis as well as the client\'s thoughts and feelings.\n\nThe nurse can facilitate a sense of trust, connection, and collaboration by:\n• Providing empathy — acknowledging the distressing nature of the diagnosis\n• Providing situations (eg, broad opening for discussion) in which the client can share thoughts and feelings in a safe environment\n• Active listening — being very attentive to what the client is saying and trying to understand what the client is thinking and feeling\n• Focusing — going beyond words and explanations to attain new awareness of a client\'s concerns\n• Communicating effectively will assist the client in coping with difficult situations, reducing stress, and developing approaches for making necessary life changes',
      educationalObjective:
        "Clients with devastating conditions or situations may have difficulty expressing their concerns, thoughts, and feelings. A nurse who is skilled in using effective communication techniques such as active listening, providing broad openings for discussion, and focusing can help clients cope with and reduce the stress of difficult situations.",
    },
    {
      id: "bcc3-q2",
      type: "order",
      question:
        "The nurse is preparing to irrigate the ears of a 67-year-old client with impacted cerumen. Place the following steps for ear irrigation in the correct order. All options must be used.",
      choices: [
        "Assess the client for fever, ear infection, or tympanic membrane injury",
        "Gently irrigate the ear canal with a slow, steady flow of solution",
        "Place a towel and an emesis basin under the ear",
        "Place the client in a sitting position with the head tilted toward the affected ear",
        "Straighten the ear canal by pulling the pinna up and back",
      ],
      answer: [0, 3, 2, 4, 1],
      choiceRationales: [
        "Step 1: Assess client for contraindications (eg, fever, ear infection) and verify the tympanic membrane is intact with no foreign bodies.",
        "Step 5: Irrigate gently with a slow, steady flow of body-temperature solution, directing the syringe tip toward the top of the ear canal.",
        "Step 3: Place a towel and an emesis basin under the affected ear to catch returning solution.",
        "Step 2: Place the client in a side-lying or sitting position with the head tilted toward the affected ear.",
        "Step 4: Straighten the ear canal by pulling the pinna up and back for adults (down and back for children age ≤3 years).",
      ],
      rationale:
        "Ear irrigation may be prescribed to remove impacted or excess cerumen; the following steps describe this procedure:\n\n• Assess client for contraindications (eg, fever, ear infection). Use an otoscope to inspect the external ear canal. Verify that the tympanic membrane is intact and ensure there are no foreign bodies (Step 1).\n• Explain the procedure to the client, including possible sensations (eg, vertigo, fullness, warmth).\n• Place the client in a side-lying or sitting position with the head tilted toward the affected ear (Step 2). Place a towel and an emesis basin under the ear (Step 3).\n• Verify that the irrigation solution is at body temperature (98.6 F [37 C]) to minimize discomfort.\n• Straighten the ear canal, pulling the pinna up and back for adults or down and back for children age ≤3 years (Step 4).\n• Irrigate gently with a slow, steady flow of solution, directing the syringe tip toward the top of the ear canal (Step 5). Avoid occluding the canal to prevent increased pressure and rupture of the tympanic membrane. Stop immediately if the client experiences severe pain, nausea, or dizziness.\n• Repeat as tolerated until the ear canal is clear or the prescribed amount is instilled.\n• Document the type, temperature, and volume of solution; exudate characteristics; response to the irrigation; and client teaching.",
      educationalObjective:
        "To perform ear irrigation, assess for contraindications (fever, ear infection, tympanic membrane injury); tilt the affected ear down; straighten the ear canal; and use a solution at body temperature to irrigate gently, aiming toward the top of the ear canal until it is clear.",
    },
    {
      id: "bcc3-q3",
      type: "multiple",
      question:
        "A nurse is caring for a client who is meeting with the palliative care team. After the meeting, the client's family asks for clarification about palliative care. Which statements about palliative care are accurate? Select all that apply.",
      choices: [
        "Palliative care focuses on quality of life and can be provided at anytime.",
        "Palliative care is only possible with a terminal diagnosis of < or equal to 6 months.",
        "Palliative Care is provided by a multidiscplinary team",
        "Palliative care is another term for hospice care",
        "Palliative care provides relief from symptoms associated with chronic illnesses.",
      ],
      answer: [0, 2, 4],
      choiceRationales: [
        "Correct — See General Rationale below. Palliative care focuses on quality of life and can be initiated at any point in a serious illness.",
        "Palliative care is not limited to the last 6 months of life and can begin immediately after diagnosis of terminal disease (eg, advanced heart failure or cancer).",
        "Correct — See General Rationale below. An interdisciplinary team (nursing staff, chaplains, social workers, therapists, nutritionists) collaborates on care.",
        "The main difference between palliative care and hospice is that clients receiving palliative care can receive concurrent curative treatment. Hospice care is only started once the client decides to forego curative treatment.",
        "Correct — See General Rationale below. Palliative care manages symptoms such as pain, dyspnea, fatigue, constipation, and nausea.",
      ],
      rationale:
        "Palliative care is a model of treatment that involves managing symptoms, providing psychosocial support, coordinating care, and assisting with decision making to relieve suffering and improve quality of life for clients and families facing serious illnesses. An interdisciplinary palliative assessment team often includes nursing staff, chaplains, social workers, therapists, and nutritionists who work together on a comprehensive treatment plan.\n\nThis model of care has been found to decrease unnecessary medical interventions and reduce depressive symptoms. Families of clients who receive palliative care interventions also experience lower rates of prolonged grief and post-traumatic stress disorder.",
      educationalObjective:
        "Palliative care focuses on quality of life and symptom management (eg, pain, dyspnea, fatigue, constipation, nausea, loss of appetite, difficulty sleeping, depression). It can be given concurrently with life-prolonging treatment in the setting of terminal disease. Palliative care is provided by a multidisciplinary care team with a focus on the clients and their families.",
    },
    {
      id: "bcc3-q4",
      type: "single",
      question:
        "An adult client is admitted with back pain and found to have a metastatic tumor on the spine. The health care provider (HCP) explains that the client has few months to live and is likely to become totally paralyzed below the waist soon. The next day, the client tells the nurse of wanting to be discharged despite the HCP's recommendation that the client stay a few more days. Which is the most appropriate initial response by the nurse?",
      choices: [
        '"I understand your desire to leave, but it would be very risky."',
        '"I will ask the palliative care nurse to talk with you to help clarify your care goals."',
        '"I will let the HCP know that you want to be discharged and do everything I can to make it happen."',
        '"Tell me more about your need to leave the hospital."',
      ],
      answer: 3,
      choiceRationales: [
        "Although leaving may be risky for the client, the nurse's warning is not an appropriate initial action.",
        "The nurse is not taking the time to listen but is passing this responsibility to another member of the team. A palliative care nurse referral may be appropriate in this situation, but the nurse needs more information and must take the time to listen to the client now.",
        "This option does not acknowledge the HCP's concern about the client still needing to be hospitalized. The nurse must first understand the client's situation and then take this information to the HCP to negotiate for a solution that acknowledges the concerns of both.",
        'Knowing that this client has just received bad news with a limited prognosis, the nurse should anticipate that the client\'s urgent request for discharge may be due to concerns about needing to complete unfinished business while still functioning. Examples of end-of-life "business" include concerns about family, finances, business responsibilities, and dealing with property and possessions. To get more information, the nurse should assess the client\'s concern and the motivation behind the request by asking an open-ended question, such as "Tell me more about ______." It is important to gain the client\'s trust, to actively listen, and to avoid immediately jumping to problem-solving during this assessment.',
      ],
      rationale:
        "With the information gained from the assessment, the nurse will be able to problem-solve with the client while intervening and advocating as appropriate.",
      educationalObjective:
        "A client facing the end of life often has unfinished business that needs to be completed, which may motivate the client to become anxious or insist on discharge. The nurse should assess the client's concern and use this information to design a care plan that will allow the client to make necessary preparations while ensuring medical care to control symptoms.",
    },
    {
      id: "bcc3-q5",
      type: "single",
      question:
        'The nurse learns that an Orthodox Jewish client has not started taking recently prescribed diltiazem extended-release capsules. The client states "I cannot take the medication in this form." What is the nurse\'s first action?',
      choices: [
        "Ask the health care provider to prescribe a different calcium channel blocker",
        "Consult with the pharmacist to see if an alternate form of the drug is available",
        "Open the capsule and sprinkle the medication in a cup of applesauce",
        "Warn the client about the dangers of uncontrolled hypertension",
      ],
      answer: 1,
      choiceRationales: [
        "It is not necessary to ask the health care provider to prescribe a different medication unless the religious dietary laws cannot be relaxed or the client desires a kosher alternate form of diltiazem (Cardizem) that is unavailable.",
        "Members of the Orthodox Jewish faith observe strict dietary laws that dictate whether certain foods and medications are considered kosher (fit to be consumed). Most capsules are coated in gelatin, a substance made from the collagen of animals, which is generally considered nonkosher. The nurse should first ask the pharmacist if an equivalent, gelatin-free form of the medication (eg, tablets) is available. If no alternate form is available, the client may want to consult with a rabbi as laws may be relaxed for those who are ill.",
        "Extended-release capsules should be swallowed whole. Crushing or breaking the capsule may cause uncontrolled delivery of the medication and increase the risk of overdose or other serious adverse effects.",
        "Although it is important to perform client teaching, the nurse should first assess the reason for this client's nonadherence to the prescribed regimen. Additionally, the nurse should avoid using scare tactics in client teaching.",
      ],
      educationalObjective:
        "Due to Orthodox Jewish dietary laws, it is not acceptable for clients who follow a kosher diet to consume capsules made from gelatin. The nurse should ask the pharmacist if an alternate form of the medication is available. If not, the client may want to consult a rabbi as laws may be relaxed for those who are ill.",
    },
    {
      id: "bcc3-q6",
      type: "single",
      question:
        "A client calls the nurse to report exacerbation of chronic lower back pain after working in the yard all weekend. Knowing that this worsened back pain is probably due to acute inflammation, the nurse recommends which nonpharmacologic intervention?",
      choices: [
        "Heating pad",
        "Positioning for comfort",
        "Rest from pain-aggravating activities",
        "Stretching exercises",
      ],
      answer: 2,
      choiceRationales: [
        "Applying heat to the injured area can promote the inflammatory process (via vasodilation); therefore, this is not the best intervention at this time. However, after the acute inflammation has resolved (usually within a few days) heat application would be appropriate to reduce pain and muscle spasms.",
        "Although the nurse should teach the client to ensure positioning for comfort to reduce pain, this is less likely to impact the inflammatory processes causing the pain.",
        "Acute exacerbation of chronic back pain is usually associated with inflammation triggered by (strenuous and/or repetitive) activities that stress the previously injured area. Interventions should be directed toward reducing inflammation. Nonpharmacologic intervention to treat the inflammation includes rest from pain-aggravating activities which may continue to promote inflammation and delay healing.",
        "Stretching exercises can also be helpful for back pain but should begin after the acute pain and inflammation have subsided.",
      ],
      educationalObjective:
        "Rest from activities that aggravate pain and inflammation is a nonpharmacologic comfort intervention to decrease the inflammation due to acute pain.",
    },
    {
      id: "bcc3-q7",
      type: "single",
      question:
        "The nurse is caring for a group of clients. Which finding requires immediate action by the nurse?",
      choices: [
        "Client scheduled for discharge who has had a peripheral IV in place for 84 hours",
        "Client with a do-not-resuscitate prescription who has swelling at the IV site",
        "Client with a saline lock who had a scheduled IV saline flush due 15 minutes ago",
        "Client with an IV infusing at 20 mL/hr who has 100 mL fluid remaining in the bag",
      ],
      answer: 1,
      choiceRationales: [
        "Peripheral IV sites should be changed no more frequently than every 72-96 hours unless complications develop. This client's IV line will likely be discontinued at discharge and is not the highest priority.",
        "During IV therapy, the nurse should monitor the site to assess for patency and signs of infection (eg, redness, drainage, edema, discomfort, warmth, coolness, hardness). Infiltration is a complication that occurs when solution infuses into the surrounding tissues of the infusion site.",
        "It is important to flush saline locks every 8-12 hours as prescribed. However, this client is not the highest priority.",
        "An IV infusing at 20 mL/hr will take 5 hours to complete when 100 mL remain in the bag.",
      ],
      rationale:
        "Interventions include:\n• Discontinuing the IV line immediately and starting a new IV, preferably on the opposite extremity\n• Continuing to monitor the infiltration site for swelling or other abnormalities (eg, redness, warmth, coolness)\n• Elevating the affected extremity to decrease swelling\n• Notifying the health care provider if severe complications (eg, cellulitis, tissue necrosis, nerve damage) develop\n• Applying a cold or warm, moist compress based on the solution infiltrated. Heat is avoided when extravasation of a vesicant (ie, drug capable of causing tissue necrosis) occurs.",
      educationalObjective:
        "The IV site should be monitored for redness, edema, discomfort, drainage, hardness, warmth, or coolness. If infiltration occurs, discontinue the IV line immediately and restart it in another site.",
    },
    {
      id: "bcc3-q8",
      type: "single",
      question:
        "A client expresses concern about facial appearance after surgery for excision of a melanoma on the side of the nose. What is the best response by the nurse?",
      choices: [
        '"Have you shared your concerns with your health care provider (HCP)?"',
        '"If I were you, I would be more worried about whether the melanoma has spread."',
        '"Scar tissue formation is part of the natural healing process. We will teach you how to care for your wound to minimize any complications."',
        '"There is special make-up you can use to hide any facial scars left from the surgery."',
      ],
      answer: 2,
      choiceRationales: [
        'This is not the best or priority response. Although the HCP will be able to give the client more information and details about the surgery and potential outcomes, the response suggests that the nurse has little or no role in providing information or teaching the client about the upcoming procedure. The response is also a "yes" or "no" question; closed-ended questions tend to minimize nurse-client interactions.',
        'This is a non-therapeutic response; it gives advice to the client, suggests that the nurse "knows better," and minimizes the client\'s concerns. It also introduces a more serious issue about the diagnosis.',
        "Clients facing surgery often have concerns and anxiety over the procedure, postoperative course, outcome, and issues related to altered body image. The best response by the nurse uses 2 therapeutic approaches aimed at reducing the client's concerns and anxiety: The client is provided with factual information about facial surgery and the healing process, and is given assurance and support that something can be done to minimize the complications of wound healing. This provides a plan of action and a sense of control over the condition and post-surgical course.",
        "This is a non-therapeutic response. Although it is true that there are methods to conceal scars and other skin discolorations, the response is dismissive and does not address the client's concerns.",
      ],
      educationalObjective:
        "Clients facing surgery often have concerns and anxiety over the procedure, postoperative course, outcome, and altered body image. Providing information about the surgical procedure, healing process, and self-care activities, and giving support will lessen anxiety and give the client a sense of control.",
    },
    {
      id: "bcc3-q9",
      type: "multiple",
      question:
        "The educator on a rehabilitation unit is teaching a graduate nurse (GN) about caring for clients who have had a stroke. Which of the following statements by the GN indicate correct understanding of the teaching? Select all that apply.",
      choices: [
        '"Approach clients with visual impairment from the affected side when entering the room."',
        '"Instruct clients with unilateral weakness to dress by donning clothes on the affected side first."',
        '"Provide written instructions for activities of daily living to clients with receptive aphasia."',
        '"Teach clients with left-sided neglect to turn their heads to scan the environment."',
        '"Teach families of clients with right-sided stroke to expect impulsive behaviors."',
      ],
      answer: [1, 3, 4],
      choiceRationales: [
        "The nurse should approach clients with unilateral blindness from the unaffected side to avoid startling the client.",
        "Clients with unilateral weakness from stroke may have limited mobility and control on the affected side. Clients being taught to dress independently should first clothe the affected side, which decreases the need for movement of impaired extremities and allows unrestricted use of unaffected limbs for assistance.",
        "Receptive aphasia (ie, Wernicke aphasia) is impairment of verbal and written language comprehension. Visual aids and hand gestures may be more effective means of communication.",
        "Unilateral neglect is an alteration in sensory perception that causes clients to ignore input from the affected side, leading to performing actions only on one side (eg, eating food on only the right side of the plate). Teaching clients to turn the head to fully scan the environment reduces the tendency to neglect one side.",
        "Clients with right-sided cerebrovascular accidents tend to be impulsive and unaware of deficits. Teaching the client's family to expect disinhibition and emotional outbursts helps family members cope with the behavioral changes and reduces frustration during interactions.",
      ],
      educationalObjective:
        "Neurological impairments from a stroke may include unilateral weakness and neglect, impulsiveness, and aphasia. The nurse should teach the client methods to improve visual perception (eg, turning head to affected side, scanning the environment) and overcome unilateral weakness (eg, dressing affected side first).",
    },
    {
      id: "bcc3-q10",
      type: "single",
      question:
        "The unlicensed assistive personnel (UAP) reports finding a reddened area on a client's sacrum during a bath. What is the nurse's priority action?",
      choices: [
        "Direct the UAP to apply a protective foam dressing",
        "Document results of the Braden Scale in the electronic record",
        "Notify the health care provider (HCP)",
        "Perform an assessment on the client's skin",
      ],
      answer: 3,
      choiceRationales: [
        "After the nurse has performed a skin assessment, it may be appropriate to direct the UAP to apply a protective foam dressing to the area.",
        "Documentation should occur after the client has been assessed thoroughly and received care.",
        "After assessing the client, the nurse can decide whether to notify the HCP.",
        "A reddened area on the sacrum puts the client at risk for skin breakdown. The nurse should first perform an assessment on the client's skin to see if there are any other reddened areas or skin breakdown present. This should be compared to previous assessments or serve as a baseline assessment of skin integrity. The Braden Scale, a tool for predicting pressure sore risk, would be appropriate to use as part of the assessment.",
      ],
      educationalObjective:
        "When the nurse receives report of a change in client condition from the UAP, the nurse should reassess the client before completing other interventions.",
    },
    {
      id: "bcc3-q11",
      type: "single",
      question:
        "Which client is at the greatest risk for development of hospital-acquired pressure injuries?",
      choices: [
        "25-year-old client with quadriplegia, urosepsis, temperature of 101 F (38.3 C), and white blood cell count of 18,000/mm3 (18.0 x 109/L)",
        "50-year-old client with AIDS who is receiving norepinephrine infusion and has a weight loss of 20 lb (9.1 kg) in a month, prealbumin level <10 mg/dL (100 mg/L), and mean arterial pressure of 50 mm Hg",
        "80-year-old client 2 days post hip replacement with dementia, 2 Jackson-Pratt drains, and hemoglobin level of 14 g/dL (140 g/L)",
        "87-year-old client 2 days post open cholecystectomy",
      ],
      answer: 1,
      choiceRationales: [
        "This client has 4 risk factors: a deficit in independent mobility and activity, spinal cord injury with quadriplegia, decreased sensation, and fever and infection.",
        "This client has 5 risk factors: chronic illness and immune deficiency disease; significant weight loss; prealbumin <16 mg/dL (<160 mg/L), indicating inadequate nutrition and protein deficiency; hypotension (decreases perfusion pressure); and receiving norepinephrine (Levophed), a vasoconstrictor. These risks affect circulation, capillary perfusion pressure, and the ability to provide adequate nutrition to the cells.",
        "This client has 3 risk factors: advanced age, surgery, and dementia. Hemoglobin is within the normal range.",
        "This client has 2 risk factors: advanced age and surgery. Surgery can be associated with deep-tissue injuries. Positioning and immobility during the surgical procedures (>2½ hours) and receiving anesthetic and vasoactive drugs (to treat hypotension) present a special risk for the development of deep-tissue injury in postoperative clients.",
      ],
      rationale:
        "Hospital-acquired pressure injuries — Risk factors and contributing factors:\n• Advanced age: Decreased skin moisture; increased skin fragility\n• Impaired sensation: Diabetes; neurovascular impairment; spinal cord injuries; surgery\n• Nutritional deficits: Anemia; decreased albumin (normal 3.5-5 g/dL) & prealbumin (16-35 mg/dL) levels\n• Perfusion/oxygenation deficits: Norepinephrine (Levophed) infusion; hypoxia; vascular disease; unstable hemodynamics (eg, hypotension)\n• Skin moisture: Dry skin or excessive moisture; incontinence; edema; fever/infection\n\nPressure injuries are areas of localized skin injury and underlying tissue caused by external pressure with or without friction and/or shearing. These result from ischemia and hypoxia of tissue following periods of prolonged pressure. Clients at greatest risk include older adults with limited movement and long bone (femur) or hip fractures, those with quadriplegia, and the critically ill.",
      educationalObjective:
        "Although pressure injuries can develop in any client with limited mobility and activity, those at most risk include older adults; those with quadriplegia; the critically ill; and those with fracture of a long bone or hip, incontinence, nutritional deficits, chronic illness, renal failure, anemia, oxygenation and circulation problems, infection, or fever.",
    },
    {
      id: "bcc3-q12",
      type: "single",
      question:
        "The nurse reviews the laboratory results for an adult male client admitted with septic shock. Which value requires the most immediate action?\n\nLaboratory results:\n• Hematocrit: 48% (0.48)\n• Hemoglobin: 16.2 g/dL (162 g/L)\n• Creatinine: 1.1 mg/dL (97 µmol/L)\n• Blood urea nitrogen: 44.4 mg/dL (15.9 mmol/L)\n• Potassium: 5.9 mEq/L (5.9 mmol/L)",
      choices: ["Blood urea nitrogen", "Creatinine", "Hematocrit", "Potassium"],
      answer: 3,
      choiceRationales: [
        "Although a blood urea nitrogen level of 44.4 mg/dL (15.9 mmol/L) is elevated, it does not require immediate action. It can increase in clients in a shock state as the result of decreased perfusion to the kidneys (pre-renal azotemia) or extra-renal factors such as dehydration, fever, or gastrointestinal bleed.",
        "Normal creatinine is 0.6-1.3 mg/dL (53-115 µmol/L).",
        "Normal hematocrit level is 39%-50% (0.39-0.50).",
        "Serum potassium may increase in clients in progressive shock as a result of metabolic acidosis, which can cause a shift of potassium from the intracellular to extracellular compartments. Because the most significant manifestation of hyperkalemia is a disturbance in cardiac conduction and the development of cardiac dysrhythmias, correction of the imbalance requires immediate action.",
      ],
      educationalObjective:
        "The most significant manifestations of hyperkalemia are disturbances in cardiac conduction and the development of potentially life-threatening cardiac dysrhythmias.",
    },
    {
      id: "bcc3-q13",
      type: "multiple",
      question:
        "The nurse teaches safety precautions of home oxygen use to a client with emphysema being discharged with a nasal cannula and portable oxygen tank. Which client statement indicates the need for further teaching? Select all that apply.",
      choices: [
        '"I can apply Vaseline to my nose when my nostrils feel dry from the oxygen."',
        '"I can cook on my gas stove as long as I have a fire extinguisher in the kitchen."',
        '"I can increase the liter flow from 2 to 6 liters a minute whenever I feel short of breath."',
        '"I should not polish my nails when using my oxygen."',
        '"I should not use a wool blanket on my bed."',
      ],
      answer: [0, 1, 2],
      choiceRationales: [
        "Vaseline is an oil-based, flammable product and should be avoided. A water-soluble lubricant may be used instead.",
        "Oxygen canisters should be kept at least 5-10 feet away from gas stoves, lighted fireplaces, wood stoves, candles, or other sources of open flames. Clients should use precautions as cooking oils and grease are highly flammable.",
        "The prescribed concentration of oxygen, usually 24%-28% for clients with COPD, should be maintained. Oxygen is prescribed to raise the PaO2 to 60-70 mm Hg and the saturations from 90%-93%. A flow rate of 2 L/min provides approximately 28% oxygen concentration, and 6 L/min provides approximately 44%. Higher rates usually do not help and can even be dangerous in clients with COPD as they can decrease the drive to breathe. The client should notify the care provider about excessive shortness of breath as additional treatment may be indicated.",
        "The client understands that nail polish remover and nail polish contain acetone, which is highly combustible.",
        "Clients should avoid synthetic and wool fabrics because they can cause static electricity, which may ignite a fire in the presence of oxygen. Clients should use cotton blankets and wear cotton fabrics.",
      ],
      rationale:
        "Oxygen is a colorless, odorless gas that supports combustion and makes up about 21% of the atmosphere. Oxygen is not combustible itself, but it can feed a fire if one occurs. When using home oxygen, safety precautions are imperative.",
      educationalObjective:
        "Safety precautions for home oxygen use include the following: no smoking; electrical devices in good condition and plugs grounded; avoiding volatile, flammable products and materials that generate static electricity; staying at least 5-10 feet away from open sources of flame; keeping fire extinguishers readily available; and regularly testing smoke detectors.",
    },
    {
      id: "bcc3-q14",
      type: "multiple",
      question:
        "A postoperative client with obesity and diabetes mellitus has an abdominal incision and is at risk for poor wound healing. Which interventions should the nurse include in the plan of care to promote wound healing and prevent dehiscence? Select all that apply.",
      choices: [
        "Administer docusate PO daily",
        "Administer ondansetron IV PRN for nausea",
        "Apply an abdominal binder",
        "Implement caloric restriction to promote weight loss",
        "Monitor blood sugar to maintain tight glucose control",
      ],
      answer: [0, 1, 2, 4],
      choiceRationales: [
        "Administering stool softeners (eg, docusate) helps prevent straining and constipation from postoperative immobility and opioid pain medications.",
        "Administering antiemetics (eg, ondansetron) as needed for nausea prevents straining that can occur with vomiting.",
        "Applying an abdominal binder provides hemostasis, supports the incision, and reduces mechanical stress on the wound when coughing and moving.",
        "Wound healing requires adequate caloric and protein intake. Although this client is obese and needs education to promote weight loss, caloric restriction could delay wound healing.",
        "Monitoring blood sugar maintains tight glycemic control (<140 mg/dL [7.8 mmol/L] fasting glucose; <180 mg/dL [10 mmol/L] random glucose) to decrease infection risk and promote wound healing.",
      ],
      rationale:
        "Dehiscence is a complication of poor wound healing that occurs when the edges of a surgical wound fail to approximate and separate (ie, partial or total separation of the skin and/or tissue layers). Dehiscence is associated with factors that impair circulation, tissue oxygenation, and wound healing (eg, diabetes, smoking, obesity, advanced age, malnutrition, infection, steroid use) and with mechanical stress on the wound (eg, straining to cough, vomit, or defecate). Interventions to prevent abdominal wound dehiscence include the above, plus splinting the abdomen by holding a pillow or folded blanket against the wound for support when coughing and moving.",
      educationalObjective:
        "Interventions to prevent wound dehiscence include administering stool softeners and antiemetics, applying an abdominal binder, and maintaining tight blood glucose control.",
    },
    {
      id: "bcc3-q15",
      type: "multiple",
      question:
        "A client is brought to the emergency department with multiple trauma injuries. The nurse sees the client's Jehovah's Witness identification card. As part of providing culturally competent care, the nurse would anticipate the client accepting which of the following? Select all that apply.",
      choices: [
        "Epoetin alfa",
        "Fresh frozen plasma",
        "Homologous packed red blood cells",
        "Normal saline",
        "Platelet transfusion",
      ],
      answer: [0, 3],
      choiceRationales: [
        "Recombinant human erythropoietin (eg, epoetin alfa) and IV iron are accepted by most Jehovah's Witnesses. These medications stimulate the bone marrow to produce more red blood cells, resulting in increased hematocrit and hemoglobin levels.",
        "Witnesses do not accept transfusions of whole blood or any of its 4 major components (ie, red cells, white cells, platelets, and plasma).",
        "Witnesses do not accept transfusions of whole blood or any of its 4 major components (ie, red cells, white cells, platelets, and plasma).",
        "Shock prevention is a major concern in the setting of blood loss and can be accomplished with the use of non-blood volume expanders such as saline, lactated Ringer's, dextran, and hetastarch. These can be administered safely to clients who refuse blood products.",
        "Witnesses do not accept transfusions of whole blood or any of its 4 major components (ie, red cells, white cells, platelets, and plasma).",
      ],
      rationale:
        "Culturally competent nursing care involves recognizing certain cultural and religious beliefs. A health-related belief of Jehovah's Witnesses is that transfusions containing blood in any form are not acceptable.",
      educationalObjective:
        "Jehovah's Witnesses believe that transfusion of blood and blood products is not acceptable. Acceptable blood product alternatives include non-blood volume expanders (eg, saline, lactated Ringer's, dextran, hetastarch) and albumin-free erythropoietin. Unacceptable treatments are transfusions of whole blood, red cells, white cells, platelets, and plasma.",
    },
    {
      id: "bcc3-q16",
      type: "single",
      question:
        "A client is admitted to the hospital for chemotherapy complications. Laboratory results show an absolute neutrophil count of 450 cells/mm3 (0.45 ×109/L). What information contained in the admission history of this client will need to be addressed during discharge education?",
      choices: [
        "Eats steamed vegetables daily",
        "Enjoys eating grilled shrimp weekly",
        "Gardens as hobby",
        "Takes a bath daily and applies moisturizer",
      ],
      answer: 2,
      choiceRationales: [
        "The client with neutropenia is allowed to consume cooked vegetables. However, raw or unwashed vegetables should be avoided due to possible contamination with pathogens as this can increase the risk of infection. A healthy diet containing vegetables is encouraged to increase consumption of necessary nutrients.",
        "Protein is a necessary component in the diet of a client receiving chemotherapy. Protein aids in the healing process of the body. As long as the meat or seafood is fully cooked, it is safe for the client with neutropenia to consume. Raw or undercooked meat/seafood is to be avoided due to possible exposure to pathogens.",
        "Soil contains many pathogens, including Aspergillus fungus, which could expose this client to infection. Gardening and contact with fresh flowers and plants should be avoided when a client is at increased risk for infection. In addition, the client's room should not have standing water. Strict hand-washing is recommended. The client should be placed in a private room while in the hospital and all visitors should wear a mask.",
        "Clients with neutropenia are encouraged to bathe daily to remove pathogens that could cause infection. Moisturizer should be applied to prevent dry skin. If the skin becomes dry or cracked, pathogens could use these openings as portals of entry; this can lead to infection in the host.",
      ],
      rationale:
        "This client has a very low absolute neutrophil count (normal: 2200-7700 cells/mm3 [2.2-7.7 ×109/L]); having <500 cells/mm3 (0.5 ×109/L) indicates severe neutropenia and increases the risk of infection. All risks for infection should be minimized in a client with neutropenia.",
      educationalObjective:
        "A low absolute neutrophil count increases a client's risk for infection. Gardening (soil) and contact with fresh flowers and plants should be avoided due to potential exposure to pathogens. The client's room should not have standing water.",
    },
    {
      id: "bcc3-q17",
      type: "single",
      question:
        'A client has just returned to the room after having a mammogram. The client is teary and in a shaky voice says to the nurse, "The radiology technician told me that it looks really bad - the tumor in my breast is very large." Which is the best response by the nurse?',
      choices: [
        '"I can see that you are very upset. Let\'s talk about what happened."',
        '"I\'ll report the technician to the head of the radiology department."',
        '"The technician never should have said that to you."',
        '"Your health care provider will discuss treatment options with you."',
      ],
      answer: 0,
      choiceRationales: [
        "Acknowledging that the client is upset conveys concern and understanding on the part of the nurse and helps establish a therapeutic dialogue. The client can vent feelings and discuss fears because the nurse provides the opportunity to talk about what happened (focusing and listening). This action also establishes interpersonal sensitivity and helps the nurse relate therapeutically to the client.",
        "This is not an appropriate response; the proper chain of command would have the nurse report the event to a supervisor.",
        "This statement may be true, but it does not facilitate a dialogue about the client's feelings and fears.",
        "This response does not address the client's feelings or what happened during the mammogram.",
      ],
      educationalObjective:
        "Therapeutic communication techniques such as acknowledgement of feelings, focusing, and listening can help establish a dialogue and relationship with a client that is protective, supportive, nurturing, and caring.",
    },
    {
      id: "bcc3-q18",
      type: "single",
      question:
        "The nurse answers a call light on a client not assigned to the nurse. The client, who was just admitted from the emergency department, requests a cup of coffee. What is the appropriate intervention?",
      choices: [
        "Allow a family member to bring the client a cup of coffee from the cafeteria",
        "Ask the client to wait until the health care provider's (HCP's) prescriptions can be verified",
        "Delegate the task to the unlicensed assistive personnel (UAP) assigned to the client",
        "Suggest water instead until admission assessment can be completed",
      ],
      answer: 1,
      choiceRationales: [
        "Once it has been verified that the client can have oral fluids and caffeine, a family member could get coffee from the cafeteria.",
        "Because the nurse is unfamiliar with the client, the prescriptions from the HCP should be reviewed before giving any fluids. It is common for clients admitted from the emergency department to be designated nothing by mouth (NPO) until appropriate diagnostics have been completed or in case of possible surgery. Caffeine would be questionable as it can interfere with certain diagnostic tests, such as nuclear cardiac studies.",
        "The nurse should verify the HCP's prescriptions; delegation to the UAP is then appropriate.",
        "If the client is not NPO, water is a good option until blood glucose can be obtained and if diagnostics affected by caffeine are prescribed.",
      ],
      educationalObjective:
        "Before giving any client oral fluids, the nurse should verify HCP prescriptions related to oral intake and prescribed diagnostics or procedures.",
    },
    {
      id: "bcc3-q19",
      type: "single",
      question:
        "A client is being seen in the clinic after receiving an external breast prosthesis after a mastectomy. What question from the nurse best evaluates the effectiveness of the prosthesis on body image?",
      choices: [
        '"Do you feel you are able to engage in sexual activity with your prosthesis?"',
        '"Do you wear the prosthesis all the time or only when out of the home?"',
        '"How do you cope with feelings of self-consciousness?"',
        '"Since receiving your prosthesis, how do you see yourself differently?"',
      ],
      answer: 3,
      choiceRationales: [
        "Sexual activity can be affected by the client's overall body image but is not a comprehensive evaluation.",
        "How often a prosthesis is used is not an indication of its effect on body image. Not all clients feel the need to wear a prosthesis for a healthy body image.",
        "Although assessing coping techniques and effectiveness is important to the client's ability to cope with the loss of a body part, this question does not evaluate the prosthesis' effect on body image. This question also assumes that the client is or should feel self-conscious.",
        "When evaluating the use of a breast prosthesis, nurses should assess the client for body image disturbance using open-ended questions and therapeutic communication.",
      ],
      rationale:
        "A breast prosthesis is an artificial appliance that is fitted to the external chest wall or inserted into a female client's undergarments to simulate previous symmetry after a mastectomy or breast trauma. This is an option for clients who are not interested in, or are not candidates for, breast reconstruction surgery. This appliance assists in the promotion of well-being, body image, and sexuality.",
      educationalObjective:
        "A breast prosthesis is used to help promote a female client's sense of well-being, body image, and sexuality after significant loss of breast tissue (eg, mastectomy, breast trauma). Nurses should use open-ended, therapeutic communication to evaluate the effect of the prosthesis on the client's body image.",
    },
    {
      id: "bcc3-q20",
      type: "single",
      question:
        "A postoperative client who is receiving continuous enteral feedings via a nasoenteric tube becomes dyspneic with a productive cough, and the nurse auscultates crackles and diminished breath sounds in lung bases. Which action is appropriate at this time?",
      choices: [
        "Administer an inhaled bronchodilator",
        "Check marked insertion depth of the tube",
        "Request a prescription for a diuretic",
        "Start the client on incentive spirometry",
      ],
      answer: 1,
      choiceRationales: [
        "An inhaled bronchodilator may be prescribed to treat aspiration pneumonia, but the priority is to stop the feeding and check tube placement to prevent additional aspiration.",
        "If a client with a feeding tube develops signs of aspiration pneumonia (diminished or adventitious lung sounds [eg, crackles, wheezing], dyspnea, productive cough), the feeding should be stopped immediately and tube placement checked (eg, measure insertion depth, obtain x-ray, assess aspirate pH). Some facilities use capnography to determine placement; if a sensor detects exhaled CO2 from the tube, it is in the client's airway and must be removed immediately.",
        "Crackles may be heard with fluid overload, aspiration, or pneumonia. A diuretic would be appropriate if a client is experiencing pulmonary edema from fluid overload. If a client receiving enteral feedings develops signs of aspiration, the nurse should initially hold feedings and assess tube placement.",
        "Incentive spirometry promotes expansion of the lungs and resolves atelectasis; however, the priority for this client is assessing for and preventing aspiration.",
      ],
      rationale:
        "A nasoenteric tube is passed through the nares into the duodenum or jejunum when it is necessary to bypass the esophagus and stomach. Nasoenteric tubes have a decreased risk of aspiration compared with nasogastric tubes; however, a nasoenteric tube can become dislodged to the lungs, causing aspiration of enteral feedings.",
      educationalObjective:
        "Nasoenteric tubes can become dislodged, causing the tube to enter the stomach or lungs. Feedings should be stopped immediately and tube placement checked if the client develops signs of aspiration.",
    },
    {
      id: "bcc3-q21",
      type: "multiple",
      question:
        "The charge nurse is instructing a new graduate nurse on performing postmortem care. Which client situations might cause the nurse to delay or not perform postmortem care? Select all that apply.",
      choices: [
        "Client died following a prolonged illness",
        "Client's family was not present when death occurred",
        "Client's religious background requires special ceremonial treatment of the body",
        "Death occurred in the emergency department following a suicide attempt",
        "Family requests a priest to perform last rites",
      ],
      answer: [2, 3, 4],
      choiceRationales: [
        "Death following a prolonged illness may be expected and would not cause a delay in postmortem care unless the family requests it.",
        "Unless family members notify the agency of any religious or cultural needs related to the deceased, they do not have to be present for postmortem care to take place.",
        "Certain cultural or religious beliefs require that care be performed by the family or clergy.",
        "Postmortem care can also be delayed, altered, or not performed in accordance with state law and agency policies. These situations include deaths that are considered non-natural, traumatic, or associated with criminal activity.",
        "The family also may want religious ceremonies performed or last rites given before the body is cleaned or disturbed in any way.",
      ],
      rationale:
        "Postmortem care typically is performed immediately following the pronouncement of death to allow visitation of the deceased by the family. There are several circumstances in which postmortem care may be delayed or not performed.",
      educationalObjective:
        "Postmortem care may be delayed or not performed if the family has certain cultural or religious beliefs or if the death is considered to be non-natural, traumatic, or associated with criminal activity.",
    },
    {
      id: "bcc3-q22",
      type: "single",
      question:
        "An elderly client with end-stage renal disease who has refused dialysis is admitted to a long-term care facility for rehabilitation following hospitalization. The next day, the client becomes agitated and says to the nurse, \"I've got to get back home to my things. I have so much to do.\" Which is the most likely interpretation of this client's behavior?",
      choices: [
        "The client has been admitted to the facility without the client's consent",
        "The client is becoming delirious and should be assessed for infection",
        "The client is concerned that someone might steal possessions",
        "The client wants to take care of business before imminent death",
      ],
      answer: 3,
      choiceRationales: [
        "The client has probably been admitted to the facility due to concerns about safe management at home. However, the statement does not indicate that the client has been admitted against the client's will.",
        "Clients with end-stage renal disease are at risk for delirium due to a buildup of toxins, which may manifest as agitation and statements about needing to go somewhere. However, the nurse should not automatically assume that the client is delirious. Instead, it is important to assess the client's concern with an open mind so that appropriate interventions can be planned.",
        'The client\'s statement about having "so much to do" suggests that this is not the concern prompting the behavior.',
        "This client with advanced renal failure who decides not to start dialysis treatments may have only a few weeks to live. Toxins will build up in the body and soon lead to increased weakness and cognitive decline. This client knows there is a limited time left to live and wants to ensure that possessions will be taken care of appropriately after the client's death.",
      ],
      educationalObjective:
        "The client with a limited life expectancy will have concerns about completing personal business, such as ensuring that possessions go to the appropriate people. The nurse should assess the client's needs and ensure that the plan of care will facilitate the client's life closure activities (eg, legacy building).",
    },
    {
      id: "bcc3-q23",
      type: "single",
      question:
        "A legally blind client is being prepared to ambulate 1 day after an appendectomy. What is the most appropriate action by the nurse?",
      choices: [
        "Arrange for the client's service dog to come to the health care facility as soon as possible",
        "Describe the environment in detail so the client can ambulate safely with a cane",
        "Instruct the unlicensed assistive personnel to walk beside the client and lead by the hand",
        "Walk slightly ahead of the client with the client's hand resting on the nurse's elbow",
      ],
      answer: 3,
      choiceRationales: [
        "The service dog may be brought to the hospital to assist in ambulation once the nurse has determined the client can ambulate safely.",
        "After evaluation by the nurse, the client may be allowed to use a cane to ambulate around the nursing unit.",
        "Instructing the unlicensed assistive personnel to ambulate the client is an inappropriate assignment for a client who is 1 day postoperative and legally blind. Nursing assessment is required to determine if the client is able to ambulate safely.",
        "On the first postoperative day, the nurse assists the client with ambulation to evaluate alertness, pain level, signs of orthostatic hypotension, problems with gait or mobility, and ability to ambulate safely. When walking with a client who is legally blind, the nurse uses the sighted-guide technique by walking slightly ahead of the client with the client holding the nurse's elbow and describing the environment.",
      ],
      educationalObjective:
        "When ambulating a client who is legally blind, the nurse uses the sighted-guide technique by walking slightly ahead with the client holding the nurse's elbow.",
    },
    {
      id: "bcc3-q24",
      type: "single",
      question:
        "The nurse is conducting a home visit to assess an elderly client with advanced heart failure who lives alone. When the nurse asks about sodium intake, the client becomes angry and says, \"I'm so tired of people telling me what to do! I'm going to eat what I want, so leave me alone!\" Which of the following is the most appropriate response by the nurse?",
      choices: [
        '"I can tell that you want me to go, so I will call in a few days to see how you are doing."',
        '"I know you are frustrated with losing control of your life."',
        '"It sounds like you are angry. Tell me what\'s bothering you."',
        '"Okay. I\'ll just check your blood pressure and then go."',
      ],
      answer: 2,
      choiceRationales: [
        "This client's angry response likely indicates an unmet need. Further assessment is indicated if the client is willing to talk. This response shuts the door on further assessment.",
        "The nurse is making an assumption that the source of the client's frustration is loss of control. This assumption may cause the nurse to draw inaccurate conclusions about the client's concerns, contributing to further escalation of anger.",
        "The client exhibits anger, which is likely a sign of grief due to loss of control from illness. However, the source of the client's anger is not clear. The nurse's statement, \"It sounds like you are angry\" reflects the nurse's perception of the client's emotion and allows the client to clarify feelings. The open-ended probing statement, \"Tell me what's bothering you,\" facilitates assessment without making assumptions.",
        "This response will probably diffuse the situation, but further assessment of the client's concern is more important. If the client remains angry and the nurse attempts to take blood pressure after being told to leave, the client may become angrier, putting the nurse's safety at risk.",
      ],
      educationalObjective:
        "The client with serious illness who exhibits anger may be experiencing anxiety, grief, or fear. The nurse should remain at a safe distance while attempting to diffuse the situation; assess the client's concerns using a calm, non-threatening approach; reflect the client's statements; and try to understand the client's feelings, perceptions, and beliefs to address the priority problem.",
    },
    {
      id: "bcc3-q25",
      type: "multiple",
      question:
        "The nurse is providing postmortem care for a client who has died after a long hospitalization. The client had a do-not-resuscitate prescription in place at the time of death. Which of the following interventions should the nurse include during postmortem care in preparation for transfer to the funeral home? Select all that apply.",
      choices: [
        "Allow a family member to assist with care",
        "Call the medical examiner for an autopsy",
        "Gently close the client's eyes",
        "Place a pad under the perineum",
        "Remove the client's dentures",
      ],
      answer: [0, 2, 3],
      choiceRationales: [
        "Postmortem care is conducted with respect and dignity. The nurse should provide opportunities for family participation and accommodate religious and cultural rituals when possible.",
        "This client's death was expected. It is not necessary to contact the medical examiner for autopsy.",
        "To perform postmortem care, the nurse should gently close the client's eyes.",
        "Place a pad under the perineum to absorb any stool or urine leaking from relaxed sphincters.",
        "Dentures are left in place, or replaced if they have been removed, before rigor mortis sets in to maintain the shape of the face. A towel can be folded and placed under the chin to keep the jaw closed.",
      ],
      rationale:
        "To perform postmortem care, the nurse should:\n• Maintain standard or isolation precautions in place at the time of death.\n• Gently close the client's eyes.\n• Remove tubes and dressings per policy, unless an autopsy or organ harvest is pending.\n• Straighten and wash the body and change the linens. Care should be given when handling the body because tissue damage and bruising occur easily after circulation has ceased.\n• Place a pad under the perineum to absorb any stool or urine leaking from relaxed sphincters.\n• Place a pillow under the head to prevent blood from pooling and discoloring the face.\n• Remove equipment and soiled linens from the room.\n• Give the client's belongings to a family member or send them with the body.",
      educationalObjective:
        "Postmortem care involves preparing the body for presentation to the family and includes hygiene (remove soiled linens and dressings, clean the body and room) and positioning (put a pillow under the head, place a pad under the perineum, close the mouth and eyes).",
    },
    {
      id: "bcc3-q26",
      type: "single",
      question:
        'A 25-year-old client is about to undergo a unilateral orchiectomy for treatment of testicular cancer. The client says to the nurse, "I\'m so worried that my future spouse is going to call off our engagement." What is the best response by the nurse?',
      choices: [
        '"Are you concerned about how the surgery will affect your sexuality?"',
        '"If you are concerned about infertility, you could always bank your sperm."',
        '"The cancer is at an early stage. You are going to be fine."',
        '"What have you and your future spouse discussed about your condition?"',
      ],
      answer: 3,
      choiceRationales: [
        'This is not the best response as it requires a short, single answer from the client and does not provide the opportunity for exploration or elaboration. "Yes" or "no" questions are generally nontherapeutic as they are not conversation enhancers.',
        "Banking sperm is an option for clients with testicular cancer. However, it is more important for the nurse to first explore the client's concerns and knowledge about the condition.",
        "This statement by the nurse may be giving false reassurance to the client. In addition, it blocks further discussion or exploration of the client's knowledge about the condition and related concerns.",
        "The client's stated concern about the future with the partner may be the way of voicing concern about how the surgery will affect sexuality. To determine what counseling or information this client needs, it is most important to first assess the client's knowledge of the condition and what the client and future spouse have already discussed, using presenting a general lead and exploration.",
      ],
      rationale:
        "A diagnosis of testicular cancer is very often a source of anxiety for a client and can cause concern about sexual performance and fertility. How a client's sexuality is affected by this diagnosis depends on how advanced the cancer is and the course of prescribed treatment. Decisions about sperm banking and/or whether the client wants to procreate in the future are best made prior to surgery, radiation, and/or chemotherapy. The client and significant others need to be given counseling and the opportunity to discuss the potential effects of treatment and the options for preserving sperm.",
      educationalObjective:
        "A diagnosis of cancer is a cause of anxiety for any client due to concerns about prognosis. A client with a diagnosis of testicular cancer will have additional concerns about sexual performance and fertility. Using therapeutic communication techniques, such as a broad opening and a general lead and exploration, will facilitate the nurse-client relationship and a meaningful discussion about the condition and concerns.",
    },
    {
      id: "bcc3-q27",
      type: "single",
      question:
        "A client of the Orthodox Jewish faith with a history of type 2 diabetes mellitus is hospitalized, recovering from a total right hip arthroplasty. At noon, the client consumed a lean roast beef sandwich with lettuce and mustard, carrot and celery sticks, and fresh fruit. What would be the most appropriate 2:00 PM snack for this client?",
      choices: [
        "Angel food cake and fresh strawberries",
        "Crackers and low-fat cheese",
        "Hard-boiled egg and blueberries",
        "Nonfat plain yogurt",
      ],
      answer: 2,
      choiceRationales: [
        "This choice might be allowable under Kosher rules; however, it is not the best choice for a client with diabetes due to the high carbohydrate content.",
        "Low-fat cheese is a dairy product and cannot be consumed within 3-6 hours of a meat/poultry meal.",
        "Individuals who practice Orthodox Judaism follow Kosher dietary laws, which separate meat/poultry from dairy (at least 3-6 hours must pass). Hard-boiled eggs and blueberries are nondairy (neutral/pareve) foods and provide a combination of carbohydrates and protein that helps regulate blood glucose.",
        "Yogurt is a dairy product and may not be consumed within 3-6 hours of meat or poultry.",
      ],
      educationalObjective:
        "Clients of the Orthodox Jewish faith follow Kosher dietary rules. These include no pork, shellfish, or fish without scales. When meat or poultry is consumed, at least 3-6 hours must pass before a dairy product may be consumed.",
    },
    {
      id: "bcc3-q28",
      type: "single",
      question:
        "An adolescent client is brought to the emergency department after being in a serious motor vehicle crash. The client is undergoing cardiopulmonary resuscitation. The nurse calls the family to inform them to come to the hospital and a family member asks how the client is doing. Which is an example of the ethical principle of beneficence when responding to the client's family?",
      choices: [
        '"He is critically ill and we are caring for his needs."',
        '"His heart has stopped and we are attempting to revive him."',
        '"I don\'t know how he is doing but you need to come."',
        '"I will have the health care provider talk"',
      ],
      answer: 0,
      choiceRationales: [
        "Beneficence is the ethical principle of doing good. Stating that the client is critically ill and is being cared for meets the ethical principle of veracity (telling the truth) while avoiding overwhelming the family before they travel to the hospital safely.",
        "This is a true statement but it is being given abruptly to the family without support or gradual adjustment. It might be so distressing that they cannot travel to the hospital safely.",
        "This is not a true statement and violates the principle of veracity. It will do nothing to help the family and might even cause them alarm that a nurse there is not informed about what is going on with their child.",
        "Although this is an option, it does nothing to deal with the situation and the family's needs adequately. It also \"passes the buck\" to another provider; the nurse should deal with the family's immediate needs at this point.",
      ],
      educationalObjective:
        "The ethical principle of beneficence means doing good. It can involve not saying all known information immediately but delaying notification until appropriate support is in place.",
    },
    {
      id: "bcc3-q29",
      type: "single",
      question:
        "An elderly war veteran with prostate cancer and coronary artery disease is hospitalized for urosepsis. The client becomes angry with the unlicensed assistive personnel (UAP), who is trying to help the client bathe. Later, the UAP expresses frustration with the client to the registered nurse. Which statement would be the most appropriate response?",
      choices: [
        '"I\'ll talk with the client to see why the client is angry."',
        '"It sounds like you shouldn\'t work with this client, so I will reassign you."',
        "\"Let's go together to ask about the client's concerns.\"",
        '"Why don\'t you go talk with the client about why the client is angry?"',
      ],
      answer: 2,
      choiceRationales: [
        "This is a team problem, so the nurse should seek a solution that includes the UAP, who can contribute to the solution and will learn from the process.",
        "Reassigning the UAP will not address the client's concern, and the client may get angry with other staff.",
        "Anger is often a sign of psychological distress stemming from anxiety, fear, or loss of control. The nurse and the UAP should go together to learn about the client's concerns, model empathetic communication, and work with the client to create a plan for hygiene and ADLs that allows more control while ensuring safety and quality care.",
        "This situation will require skilled communication and an empathetic approach, which the UAP is probably not ready to handle alone.",
      ],
      educationalObjective:
        "Anger is often a symptom of psychological distress associated with anxiety, fear, or loss of control. An appropriate response to an angry client is to listen with an open, accepting attitude, and collaborate with the client and other staff to create a care plan that addresses psychological and physical needs.",
    },
    {
      id: "bcc3-q30",
      type: "multiple",
      question:
        "The nurse is caring for a client with advanced Alzheimer disease. Which techniques are appropriate when speaking with this client? Select all that apply.",
      choices: [
        "Ask open-ended questions",
        "Face the client while speaking",
        "Speak in a loud voice",
        "Turn off the television and close the door",
        "Use simple statements and questions",
      ],
      answer: [1, 3, 4],
      choiceRationales: [
        "Asking open-ended questions is a valuable communication technique for collecting information from most clients, but it may confuse the client with AD. The nurse should instead ask simple, direct questions.",
        "Facing the client allows the client to visualize the speaker's face and helps reduce distraction.",
        "AD results in a reduction in cognitive function. Speaking loudly does not improve comprehension and may increase anxiety and confusion.",
        "Providing a quiet environment (eg, turning off the television, closing the door) removes competing or distracting stimuli.",
        "The best way for the nurse to obtain information and communicate is to use simple statements and questions.",
      ],
      rationale:
        "Alzheimer disease (AD) is a progressive neurodegenerative disease that causes reduced cognitive function (dementia) in older individuals (most commonly age >60). Conversation becomes progressively more difficult, and the client experiences word-finding difficulty.",
      educationalObjective:
        "When speaking with a client with Alzheimer disease, the nurse should face the client and use clear, simple statements and questions. Facing the client allows the client to visualize the speaker's face and helps reduce distraction. The nurse should also maintain a quiet environment to reduce competing or distracting stimuli.",
    },
    {
      id: "bcc3-q31",
      type: "multiple",
      question:
        "The nurse is providing discharge instructions to a 70-year-old client newly diagnosed with heart failure who has a low literacy level. What are some teaching strategies that the nurse can use for this client? Select all that apply.",
      choices: [
        "Conduct teaching sessions while a family member is present",
        "Discourage the client from using the internet to look up health information",
        "Have client watch a DVD about heart failure management",
        "Print out pictures of a food label and review where to look for sodium content",
        "Speak slowly and loudly so the client can understand you",
      ],
      answer: [0, 2, 3],
      choiceRationales: [
        "Including a family member in the teaching process will assist the client in reinforcement of the material at a later date.",
        "Older adults are using the internet in increasing numbers as are clients with low literacy. It is important for the nurse to teach the client and possibly supply a list of reputable sites for the client to view.",
        "Professionally produced programs are beneficial as they contain high quality visual content as well as delivery of auditory content in lay person's language.",
        "Using pictures and simplified text is beneficial to the older adult with low literacy.",
        "Unless the client is hard of hearing, speaking slowly and loudly is unnecessary and demeaning.",
      ],
      rationale:
        "The nurse needs to consider several factors when selecting teaching strategies; these include client characteristics (eg, age, educational background, language skills, culture), subject matter, and available resources.",
      educationalObjective:
        "For a client with low literacy, the nurse should use multiple teaching strategies including professionally produced educational programs, pictures with simplified text, and inclusion of a family member during teaching sessions.",
    },
    {
      id: "bcc3-q32",
      type: "single",
      question:
        "The nurse admits an 81-year-old client with gastroenteritis. Admission vital signs are temperature 101 F (38.3 C), blood pressure 90/42 mm Hg, pulse 118/min, and respirations 32/min. Pulse oximetry shows 88%. The nurse suspects which of the following factors may be affecting accuracy of the pulse oximetry reading?",
      choices: ["Dehydration", "Elevated temperature", "Hypotension", "Tachypnea"],
      answer: 2,
      choiceRationales: [
        "Although dehydration can be associated with conditions that could cause decreased pulse oximetry readings, it is not an independent factor.",
        "Elevated temperature is not a factor that could cause an inaccurately low pulse oximeter reading.",
        "The sensor relies on adequate tissue perfusion, so low blood flow or decreased perfusion (such as hypotension, hypovolemic shock, vasoconstriction, PVD, edema, cardiac dysrhythmias, heart failure) can decrease SpO2 readings. Other factors include improper sensor positioning/fit, excessive movement, smoke inhalation, and carbon monoxide poisoning.",
        "Although tachypnea can be associated with conditions that could cause decreased pulse oximetry readings, it is not an independent factor.",
      ],
      rationale:
        "A pulse oximeter is a noninvasive device that estimates the arterial blood saturation (SaO2) by using a sensor attached to the adult client's finger, toe, earlobe, nose, or forehead. The sensor (reusable clip or disposable adhesive) contains both light-emitting and light-sensing components and measures the amount of light absorbed by hemoglobin in the arterial blood. Because the sensor estimates the value at a peripheral site, the oximeter reports the value as SpO2.",
      educationalObjective:
        "Because the pulse oximeter sensor relies on adequate tissue perfusion, any condition associated with low blood flow or low perfusion states can decrease the reading. Pulse oximetry is also inaccurate in clients with carbon monoxide poisoning.",
    },
    {
      id: "bcc3-q33",
      type: "single",
      question:
        "An adult client has developed diarrhea 24 hours after the initiation of total enteral nutrition via nasogastric tube. The client is receiving a hypertonic formula. What is the best nursing action?",
      choices: [
        "Dilute the formula with water",
        "Discontinue the tube feeding",
        "Send a stool sample to the lab for culture and sensitivity",
        "Slow the rate of administration of the feeding",
      ],
      answer: 3,
      choiceRationales: [
        "Diluting enteral formulas is not necessary. This practice may increase the risk of intolerance secondary to microbial contamination and may result in inadequate nutrition.",
        "It is not necessary to discontinue the feeding; the client needs nutrition support.",
        "Sending a stool sample for culture and sensitivity would be appropriate if bacterial contamination or a bacterial infection is suspected as the cause of the diarrhea. It is not the best nursing action in this situation.",
        "Hypertonic formulas sometimes cause nausea, vomiting, or diarrhea at initiation because high osmolality pulls fluid into the GI tract (similar to dumping syndrome). Slowing down the rate of administration usually alleviates these symptoms, after which the feeding can gradually progress to the goal rate.",
      ],
      educationalObjective:
        "Complications of total enteral nutrition at the start of treatment are nausea, vomiting, and diarrhea. These signs and symptoms can usually be alleviated by slowing down the rate of administration and then gradually increasing the rate to the established goal.",
    },
    {
      id: "bcc3-q34",
      type: "single",
      question:
        'The client has a dislocated shoulder and the nurse is assisting the health care provider with bedside procedural moderate sedation (conscious sedation). During the procedure, the client becomes restless and cries out "Help me!" What action should the nurse take first?',
      choices: [
        "Administer midazolam per protocol",
        "Check the client's pulse oximeter",
        "Give more morphine per protocol",
        "Open the airway with head tilt-chin lift",
      ],
      answer: 1,
      choiceRationales: [
        "Adequate oxygenation should be established first before administering additional benzodiazepine for sedation.",
        "When there is new, sudden onset of restlessness/agitation, the nurse should first think about oxygenation (or blood glucose). The desired level of sedation is level 3 on the Ramsay Sedation Scale, during which the client is drowsy but responds to a voice command.",
        "Oxygenation should be assessed before administering additional narcotics for pain. Change in the level of consciousness (restlessness/agitation or lethargy/sedation) can be an indication of excess medication and should be assessed before administering additional drugs.",
        "If the client is speaking, the airway is open. Opening the airway would be an initial response if there is new onset of snoring respirations (the tongue falling back due to relaxation and blocking the airway).",
      ],
      educationalObjective:
        "When new-onset restlessness occurs during procedural sedation, oxygenation should be considered first before administering additional medications. If the client is snoring, opening the airway should be considered.",
    },
    {
      id: "bcc3-q35",
      type: "single",
      question:
        "The nurse is caring for a 48-year-old executive on the cardiac unit who has just been diagnosed with primary hypertension. Which teaching strategy implemented by the nurse is most likely to be effective for this client?",
      choices: [
        "Leave diet pamphlets for the client to review at a later time",
        "Refer the client to the nurse case manager to follow up with diet instructions",
        "Sit with the client during meal selections and assist with identification of low sodium options",
        "Turn the television on in the client's room to the patient education channel to watch",
      ],
      answer: 2,
      choiceRationales: [
        "Pamphlets will be helpful to reinforce the teaching that the nurse has already done in the hospital with the client directly.",
        "Referring to a dietician before discharge or for follow-up is helpful, but the opportunity to teach when the information is immediately applicable is preferred.",
        "Adults learn best when teaching provides information that the client views as being needed immediately and when actively involved. Sitting down with the client to assist with low-sodium menu choices actively engages the client with immediately applicable information.",
        "The hospital's education channel is a good source of information for the client, but it does not actively involve the client in the teaching.",
      ],
      educationalObjective:
        "The nurse should actively engage the client in teachings that the client is ready to receive and perceives as an immediate need.",
    },
    {
      id: "bcc3-q36",
      type: "single",
      question:
        "A client is scheduled for coronary artery bypass surgery in the morning. In the middle of the night, the nurse finds the client wide awake. The client demonstrates symptoms of extreme anxiety and tells the nurse about wanting to refuse the surgery. Which statement by the nurse would be most appropriate?",
      choices: [
        '"Please try not to worry, you have an excellent surgeon."',
        '"Tell me about how you feel about your surgery."',
        '"Why are you considering refusing the surgery?"',
        '"You have the right to make your own decisions and can refuse the surgery."',
      ],
      answer: 1,
      choiceRationales: [
        "This statement is nontherapeutic as giving false reassurance minimizes the client's concerns and diminishes trust between the nurse and client.",
        '"Tell me about how you feel about your surgery" encourages the client to express the source of anxiety using an open-ended question, enabling the nurse to address specific concerns and provide individualized support.',
        'This statement is nontherapeutic and intimidating. Asking "why" and "how" is an ineffective method of gathering information.',
        "A client may share a decision with the nurse in an effort to discuss feelings. This statement is nontherapeutic because giving approval of the client's decision does not encourage the client to express concerns about the surgery.",
      ],
      educationalObjective:
        "Therapeutic conversation techniques (eg, active listening, using open-ended questions) encourage the client to express feelings and ideas and establish an open, trusting relationship with the nurse. Nontherapeutic communication techniques (eg, expressing approval or disapproval, giving advice, asking why) discourage expression of feelings and ideas and close down the conversation between the nurse and client.",
    },
    {
      id: "bcc3-q37",
      type: "single",
      question:
        'The nurse begins to assist with ambulation of a 9-year-old client who is 1 day postoperative appendectomy when the child cries out, "It hurts too much. I can\'t do it." Which action should the nurse complete first?',
      choices: [
        "Administer a PRN analgesic and monitor for adverse effects",
        "Ask the client to point to a numeric scale to indicate pain level",
        "Come back later in the day to attempt ambulation again",
        "Encourage the client to walk to promote blood circulation",
      ],
      answer: 1,
      choiceRationales: [
        "Analgesics (eg, opioids, NSAIDs) along with adjuvant analgesics are appropriate pain control measures in children. However, pain should be assessed before medications are administered.",
        "The nurse should first assess the client's pain to determine the appropriate pharmacologic or nonpharmacologic measure and establish a baseline for evaluating effectiveness. A numeric pain scale (0–10) is appropriate for children typically starting at age 8 who understand numbers.",
        "Returning later in the day allows the client to rest but does nothing to relieve the current pain.",
        "Encouraging the client to walk while ignoring the expressed pain is a nontherapeutic response, which poses a threat that could upset the child.",
      ],
      educationalObjective:
        "When a client is in pain, assessment is the first necessary nursing action. Pain assessments help determine the appropriate relief measure and serve as a baseline for evaluating the effectiveness of the chosen pharmacologic or nonpharmacologic measure.",
    },
    {
      id: "bcc3-q38",
      type: "multiple",
      question:
        "The nurse initiates prescribed intravenous (IV) therapy on an 86-year-old hospitalized client. Which life span concept(s) should be considered when initiating IV therapy and caring for an older adult receiving IV therapy? Select all that apply.",
      choices: [
        "Avoid infusion devices in confused clients as alarms can be disruptive",
        "Cardiac and renal changes may put the client at risk for hypervolemia",
        "Older adults may have more fragile veins, increasing the risk of infiltration",
        "Skin protectants and nonporous tape are helpful in reducing skin tears on fragile skin",
        "Use a 30–45-degree angle on insertion because older adults have deeper veins that roll",
      ],
      answer: [1, 2, 3],
      choiceRationales: [
        "Use of an infusion pump is recommended, even in clients with dementia, as they are at increased risk for fluid imbalance.",
        "Age-related cardiovascular and renal function changes in older adults (mild increase in heart size/thickness, prolonged filling time, declined GFR) put the client at risk for rapid development of hypervolemia.",
        "Older adults with fragile veins are at increased risk for IV infiltration; therefore, the site should be monitored carefully by the nurse every 1–2 hours.",
        "Fragile skin may tear easily; use nonporous tape, skin protectant solutions, and minimal tourniquet pressure.",
        "Use a 5–15-degree angle on insertion as veins of the elderly are usually more superficial.",
      ],
      rationale:
        "The nurse must consider several life span changes that occur with aging when initiating IV therapy and caring for IV infusions in the older adult:\n• Because hearing and visual impairments may pose a problem for client education, speak clearly and face the client when speaking.\n• Use the smallest gauge catheter (24–26 gauge) indicated for the client's therapy as veins are more fragile.\n• Consider vein sites to promote client independence (non-dominant arm, avoiding back of the hand).",
      educationalObjective:
        "Important age-related considerations for the older adult receiving IV therapy include consideration of renal and cardiac function to prevent hypervolemia, use of an infusion pump for control, close monitoring of the site for infiltration and infection, measures to prevent skin tears, and use of small-bore (24–26 gauge) IV catheters and correct technique (5–15-degree angle) for insertion of an IV into fragile veins.",
    },
    {
      id: "bcc3-q39",
      type: "multiple",
      question:
        "The nurse provides an in-service for hospital staff on how to prevent pressure injuries in clients with limited mobility. Which instructions are appropriate for the nurse to include? Select all that apply.",
      choices: [
        "Apply moisture barrier cream to dry skin",
        "Clean perineal area after incontinent episodes",
        "Massage bony prominences frequently",
        "Place foam-padded seat cushions on chairs",
        "Reposition clients in bed every 6 hours",
      ],
      answer: [0, 1, 3],
      choiceRationales: [
        "Use emollients and barrier creams to hydrate, protect, and strengthen the skin.",
        "Provide prompt incontinence care and use additional barrier cream to keep skin clean and dry; this will further help reduce irritation and associated breakdown of the skin.",
        "Massage is not an acceptable intervention for pressure injury prevention as it can lead to deep tissue damage. It is contraindicated in the presence of inflammation, damaged blood vessels, or fragile skin.",
        "Use foam padding on chairs, commode seats, and other surfaces to help reduce pressure on bony prominences.",
        "Clients must be repositioned and turned every 2 hours. Turning clients every 6 hours is too infrequent and will not confer the same protection against pressure and associated tissue ischemia.",
      ],
      rationale:
        "National Pressure Injury Advisory Panel pressure injury prevention guidelines:\n• Skin care: Barriers for incontinence; hydration; moisturizer\n• Repositioning: Pad bony prominences and medical devices; lift, do not pull; limit chair time; minimize shearing & frictional forces; turn every 2-4 hr\n• Nutrition: Calorie counting (30-35 kcal/kg/day); enteral nutrition; high-protein nutritional supplements (1.25-1.5 g/kg/day); deficiency assessment\n• Support surfaces: Alternating pressure; avoid donut-type devices & synthetic sheepskins; heel protection; mattress overlay\n\nAssess every client's risk (using the Braden scale) upon admission and at least once daily. Reposition clients with a turn sheet every 2 hours using pillows or foam wedges; avoid dragging the client up in bed.",
      educationalObjective:
        "Skin assessment, proper skin care, repositioning every 2 hours, adequate nutrition, and proper support surfaces are effective in helping prevent pressure injuries. Massage over the bony prominences is not recommended for pressure injury prevention.",
    },
    {
      id: "bcc3-q40",
      type: "single",
      question:
        "A client scheduled for surgery indicates on their preoperative questionnaire a religious preference with spiritual needs. Which action is most appropriate for the nurse to make at this time?",
      choices: [
        "Ask the client when a spiritual leader or clergy member is coming to visit",
        "Document the response and notify the health care provider and perioperative team",
        "Follow up with the client regarding the nature of their spiritual needs or religious practices",
        "Notify the hospital chaplain and tell the client that the chaplain will come by to assist",
      ],
      answer: 2,
      choiceRationales: [
        "Asking a client if a spiritual leader or clergy member is coming to visit may alarm the client or raise suspicion about the surgery. It also assumes that the client's religious or spiritual practices involve a spiritual leader or clergy person.",
        "The nurse should attempt to gather more information before notifying the perioperative team. Simply documenting the questionnaire response does not address the client's spiritual needs.",
        "During the nursing process, the nurse should first assess the client's needs to best address them. By following up regarding the questionnaire and asking about the specific nature of spiritual needs or religious practices, the nurse can effectively assist the client and create an appropriate plan of care.",
        "The chaplain should not be called until the nurse has assessed the client's specific needs. The client may not wish to see a chaplain.",
      ],
      educationalObjective:
        "Spiritual, cultural, and religious needs are an important part of the nursing assessment and plan of care. Clients have the right to verbalize and practice their beliefs; the nurse should facilitate spiritual practices within the plan of care.",
    },
    {
      id: "bcc3-q41",
      type: "single",
      question:
        "The nurse is caring for a client newly prescribed crutches. Which finding indicates the need for further teaching?",
      choices: [
        "The axillary pads are torn and show signs of wear",
        "The client has a 30-degree bend at the elbow when walking",
        "The crutches and injured foot are moved simultaneously in a 3-point gait",
        "There is a 3 finger-width space noted between the axilla and axillary pad",
      ],
      answer: 0,
      choiceRationales: [
        "Wear and tear of the axillary pads raises concern for incorrect use or fit of crutches. Excessive prolonged pressure on the axillae can cause radial nerve damage (crutch paralysis/palsy) from crutches that are too long or leaning on top of the crutches.",
        "Handgrip location should allow 20-30 degrees of flexion at the elbow.",
        "In a 3-point gait (used for partial or no weight-bearing on the affected extremity), the injured extremity and crutches are moved simultaneously. Clients usually progress from 3-point gait to 2-point gait to 4-point gait.",
        "There should be a 3-4 finger-width space (1-2 in [2.5-5 cm]) between the axilla and axillary pad. Body weight should be supported on the hands and arms, not the axillae.",
      ],
      educationalObjective:
        "Proper crutch fit includes a 3-4 finger-width space between the axillary pad and axilla and a handgrip location that allows 20-30 degrees of elbow flexion. Clients should support their body weight on the hands and arms, not the axillae. Wear and tear on the crutch pads may indicate improper use or fit. Clients progress from 3-point gait (no to partial weight-bearing) to 2-point gait and then 4-point gait as rehabilitation continues.",
    },
    {
      id: "bcc3-q42",
      type: "multiple",
      question:
        "A client is being discharged after having a coronary artery bypass grafting (CABG) x 5. The client asks questions about the care of chest and leg incisions. Which instructions should the registered nurse include? Select all that apply.",
      choices: [
        "Report any itching, tingling, or numbness around your incisions",
        "Report any redness, swelling, warmth, or drainage from your incisions",
        "Soak incisions in the tub once a week then clean with hydrogen peroxide and apply lotion",
        "Wash incisions daily with soap and water in the shower and gently pat them dry",
        "Wear an elastic compression hose on your legs and elevate them while sitting",
      ],
      answer: [0, 1, 3, 4],
      choiceRationales: [
        "Itching, tingling, and numbness around the incisions may be present for several weeks due to damage to the local nerves.",
        "Report any redness, swelling, and increase in drainage or if the incision has opened.",
        "Tub baths should be avoided due to risk of introducing infection. Do not apply powders or lotions on incisions as these trap the bacteria at the incision.",
        "Wash incisions daily with soap and water in the shower. Gently pat dry.",
        "Wear a supportive elastic hose on the legs. Elevate legs when sitting to decrease swelling.",
      ],
      rationale:
        "Incisions may take 4-6 weeks to heal. The nurse should instruct clients on how to care for their incisions:\n• Wash incisions daily with soap and water in the shower. Gently pat dry.\n• Itching, tingling, and numbness around the incisions may be present for several weeks due to damage to the local nerves.\n• Tub baths should be avoided due to risk of introducing infection.\n• Do not apply powders or lotions on incisions as these trap the bacteria at the incision.\n• Report any redness, swelling, and increase in drainage or if the incision has opened.\n• Wear a supportive elastic hose on the legs. Elevate legs when sitting to decrease swelling.",
      educationalObjective:
        "The nurse should instruct the client with chest and leg incisions from CABG to wash them daily with soap and water in the shower. In addition, the client must be instructed not to apply any powders or lotions to the incisions, to report any redness, swelling or increase in drainage, and to wear an elastic compression hose on the legs.",
    },
    {
      id: "bcc3-q43",
      type: "single",
      question:
        "The pediatric clinic nurse is educating staff on culturally competent care by describing common dermatologic effects of alternative medicine therapies. Which finding would be inappropriate to include as an expected finding of alternative medicine practices?",
      choices: [
        "1-cm craters on the skin of the abdomen",
        "Circular, bruised blemishes on the back",
        "Marks that appear to be human bites on the arms",
        "Welt-like linear lesions on the back",
      ],
      answer: 2,
      choiceRationales: [
        "Moxibustion involves placing ignited moxa plants on the skin near the area of concern and can leave small craters on the skin. This is appropriate to include in staff education of culturally competent care.",
        "Cupping is used by many cultures to remove illness from the body; a steam-filled cup placed on the skin causes circular, bruised blemishes. This is appropriate to include.",
        "Marks that appear to be human bites require further follow-up as these are not common in alternative medicine. Any marks consistent with child abuse (eg, bite marks, cigarette burns, bruises in various stages of healing) should be reported to the appropriate authorities.",
        "In some cultures, coining involves stroking lubricated skin of the back firmly with a rounded surface (eg, coin, spoon), producing welt-like linear lesions.",
      ],
      educationalObjective:
        "To provide culturally competent care, nurses should be aware of alternative medicine practices that can present with dermatologic findings. Any marks consistent with child abuse (eg, bite marks) should be reported to the appropriate authorities.",
    },
    {
      id: "bcc3-q44",
      type: "single",
      question:
        "In which position would the nurse place a client recovering from a right modified radical mastectomy who is admitted from the post-anesthesia unit?",
      choices: [
        "High-Fowler's position with the affected side's arm resting on the bed",
        "Semi-Fowler's position with the affected side's arm on several pillows",
        "Supine with the affected side's arm on several pillows",
        "Supine with the affected side's arm resting on the bed",
      ],
      answer: 1,
      choiceRationales: [
        "Placing the client in a high-Fowler's position immediately after anesthesia might cause a decrease in blood pressure and subsequent dizziness. Resting the affected side's arm on the bed places it in a dependent position, leading to swelling from decreased lymphatic and venous drainage.",
        "Immediately after mastectomy surgery, the client is placed in a semi-Fowler's position with the affected side's arm and hand elevated on several pillows to promote drainage and prevent venous and lymphatic pooling. Finger flexing starts immediately, with gradual arm/shoulder exercises aiming for full ROM within 4-6 weeks.",
        "Raising the head of the bed slightly promotes ease of breathing in addition to elevating the arm on several pillows.",
        "Raising the head of the bed slightly promotes ease of breathing, and resting the arm on several pillows prevents lymphatic pooling.",
      ],
      educationalObjective:
        "Immediately post mastectomy, the client is placed in a semi-Fowler's position to promote ease of breathing. The affected side's arm and hand should be elevated on several pillows to promote drainage and prevent lymphatic pooling.",
    },
    {
      id: "bcc3-q45",
      type: "single",
      question:
        "The nurse is teaching a client with insomnia about techniques to improve sleep habits. Which statement by the client requires further teaching?",
      choices: [
        '"I will avoid naps later in the day."',
        '"I will keep the bedroom temperature cool."',
        '"I will read in bed before trying to go to sleep."',
        '"I will try to go to bed and wake up at the same time each day."',
      ],
      answer: 2,
      choiceRationales: [
        "It is best to avoid naps during the day, especially later in the day. Any naps taken should be short (20-30 min).",
        "The client should keep the bedroom slightly cool, quiet, and dark for comfort.",
        "Clients should be taught to avoid non–sleep-related activities (eg, reading, television, working) other than sex in bed. Relaxed reading before bed is helpful for stimulating sleep but should occur in a different setting, not in bed.",
        "As much as possible, the client should develop a consistent sleep-wake pattern (ie, same bedtime and wake time each day) to obtain 7-8 hours of sleep nightly.",
      ],
      rationale:
        "The nurse should encourage the following healthy sleep habits:\n• Avoid caffeine, nicotine, and alcohol within 4-6 hours of sleep\n• Exercise daily but avoid exercise or strenuous activity within 4-6 hours of sleep\n• Avoid going to bed hungry or eating a heavy meal just before bed\n• Practice relaxation techniques (eg, deep breathing) if stress is causing insomnia",
      educationalObjective:
        "The nurse should teach clients with insomnia good sleep hygiene such as using the bed for sleep only (no reading or television), avoiding stimulants (eg, caffeine) before bedtime, keeping the bedroom cool and dark, and developing a consistent sleep-wake pattern (ie, same bedtime and wake time each day).",
    },
    {
      id: "bcc3-q46",
      type: "single",
      question:
        "The nurse is caring for an 83-year-old bedridden client experiencing fecal incontinence. Which nursing intervention is the highest priority for this client?",
      choices: [
        "Consult with the wound care nurse specialist",
        "Insert a rectal tube to contain the feces",
        "Provide perianal skin care with barrier cream",
        "Use incontinence briefs to protect the skin",
      ],
      answer: 2,
      choiceRationales: [
        "Wound care and incontinence specialists are useful resources in developing a bowel and/or incontinence management plan; however, the highest priority is promotion of skin integrity.",
        "Rectal tubes and other indwelling containment devices can cause skin/mucosal breakdown, decreased response of the anal sphincter, and infection. Skin integrity may be maintained without the risks associated with these devices; however, if other measures fail, these devices may be used.",
        "The presence of stool can lead to skin breakdown, UTIs, spread of infection (eg, Clostridium difficile), and wound contamination. Maintenance of perineal and perianal skin integrity is highest priority: promptly cleanse gently with mild soap, dry the area, apply a thick moisture barrier product, and provide clean, dry linens.",
        "Absorptive incontinence products (eg, pads, undergarments) can be used after interventions to prevent incontinence and maintain perineal hygiene have failed. Adult briefs may cause chemical irritation of the skin if not moisture-wicking.",
      ],
      educationalObjective:
        "Interventions to prevent and handle fecal incontinence should be implemented from least to most invasive. Maintenance of skin integrity through perineal and perianal hygiene is the highest priority. Implementation of containment products (eg, absorbent pads, adult briefs, rectal tubes) can be considered after hygiene practices fail.",
    },
    {
      id: "bcc3-q47",
      type: "single",
      question:
        "A client who is 24 hours postoperative bowel resection is receiving IV opioids PRN for severe pain. The nurse reviews the health care provider's prescription to discontinue the continuous IV normal saline. What is the nurse's most appropriate action?",
      choices: [
        "Convert to a saline lock",
        "Remove the IV catheter",
        "Request a prescription for a saline lock",
        "Slow the IV fluids to a keep-vein-open rate",
      ],
      answer: 0,
      choiceRationales: [
        "The nurse should discontinue the IV infusion of normal saline and apply a saline lock to maintain IV access while preventing clotting. The prescription to lock the IV catheter is implied because the client is currently receiving PRN IV opioids, and a saline lock allows greater mobility than a continuous infusion.",
        "The client is only 24 hours postoperative abdominal surgery, so IV access is necessary to administer medications (eg, antibiotics, analgesics, antiemetics).",
        "The HCP's prescription specifies discontinuing IV fluids, not removing the IV catheter or slowing the infusion to a KVO rate. Also, a KVO prescription would require clarification for a precise rate.",
        "The HCP's prescription specifies discontinuing IV fluids, not slowing the infusion to a keep-vein-open (KVO) rate. Also, the nurse would need to clarify a KVO prescription with the HCP for a precise rate.",
      ],
      educationalObjective:
        "IV access is necessary for administering intermittent IV opioids to control postoperative pain. A saline lock keeps the line patent and allows greater mobility than a continuous infusion.",
    },
    {
      id: "bcc3-q48",
      type: "multiple",
      question:
        "A nurse is caring for a client with blindness due to diabetic retinopathy. Which interventions should the nurse implement for this client? Select all that apply.",
      choices: [
        "Ask a family member about the client's preferences for room arrangement",
        "Offer the client an elbow to hold, and walk a half-step ahead for guidance",
        'Say "goodbye" when leaving the room to help orient the client',
        "Speak slowly and slightly louder so the client can understand",
        "Use a clock-face pattern to explain food arrangement on the client's meal tray",
      ],
      answer: [1, 2, 4],
      choiceRationales: [
        "Asking the caregiver or family member about the client's personal preferences does not promote independence or self-advocacy. The nurse should ask the client directly about the desired room arrangement.",
        "Offer the client an elbow for guidance while walking slightly ahead and describing the environment.",
        "Announce room entry and exit to orient and avoid startling the client.",
        "The nurse should speak to the client in a normal tone of voice to facilitate communication. Speaking slowly and slightly louder would be useful for a client with a hearing deficit.",
        "Describe the location of items (eg, food, hygiene supplies) using a clock-face orientation so the client can find them easily.",
      ],
      rationale:
        "The nurse should create a therapeutic and safe environment for the client who is blind while fostering as much independence as possible. Nursing interventions include:\n• Instruct the client to use a cane with the dominant hand and to sweep areas in front from side to side for orientation.\n• Orient the client to the room and maintain this orientation for safety.",
      educationalObjective:
        "When caring for a client who is blind, the nurse should create a safe therapeutic environment and foster client independence by orienting the client to the surroundings, announcing room entry and exit, guiding the client by offering an elbow and walking slightly in front, using a clock-face description to orient the client to the location of objects, and asking the client directly about preferences.",
    },
    {
      id: "bcc3-q49",
      type: "multiple",
      question:
        "Which interventions does the nurse perform to promote normal rest and sleep patterns for a critically ill client? Select all that apply.",
      choices: [
        "Dimming the lights at night",
        "Increasing the level of continuous IV sedation during nighttime hours",
        "Leaving the television on for diversion at night",
        "Opening the window blinds/shades in the morning",
        "Scheduling interventions and activities during the day when possible",
        "Turning off equipment alarms in the client's room at night",
      ],
      answer: [0, 3, 4],
      choiceRationales: [
        "It is important to maintain the client's normal circadian rhythms in the intensive care unit (ICU). Dimming the lights at night helps maintain the normal sleep-wake cycle.",
        "Continuous IV sedation, if indicated, should be given at the lowest dose adequate for pain management.",
        "Unless the client is awake and chooses to have the television turned on, this extra stimulus is disruptive to sleep.",
        "Opening the shades in the morning helps maintain the normal sleep-wake cycle.",
        "Scheduling interventions and activities during the day helps maintain the normal sleep-wake cycle.",
        "Turning the alarms off in the client's room would pose a risk to safety, as the nurse may not be alerted to a change in condition or equipment failure. If possible, alarm parameters should be adjusted according to the client's routine to prevent unnecessary awakening.",
      ],
      rationale:
        "It is important to maintain the client's normal circadian rhythms in the intensive care unit (ICU). Interventions that help to maintain the normal sleep-wake cycle include dimming the lights at night, providing quiet and uninterrupted periods of sleep when possible, scheduling interventions and activities during the day, frequently reorienting the client as necessary, and opening the shades in the morning. Excessive stimuli and lack of sleep can predispose the client to delirium.",
      educationalObjective:
        "To prevent disorientation and delirium in the ICU, it is important to develop a plan of care that includes maintaining the client's normal circadian rhythm.",
    },
    {
      id: "bcc3-q50",
      type: "single",
      question:
        'A client on hospice home care is taking sips of water but refusing food. Family members appear distressed and insist that the personal care worker "force feed" the client. What is the priority nursing action?',
      choices: [
        "Explain to the family that this is a normal physiological response to dying",
        "Explore the family's thoughts and concerns about the client's refusal of food",
        "Recommend a feeding tube",
        'Tell the family that "force feeding" the client could cause the client to choke on the food',
      ],
      answer: 1,
      choiceRationales: [
        "Families and caregivers need to understand the effects of food and water in all stages of a terminal illness; however, it is more important to first explore the family's feelings and concerns.",
        "When a terminally ill person refuses food, family members often become upset and feel personally rejected or associate refusal of food with 'giving up.' The RN needs to explore family members' concerns and fears, listen as they express feelings, help them identify other ways to express care, and provide education about food and water at the end of life.",
        "Although it is not unusual for a client to be admitted to hospice with a feeding tube already in place, tubes are generally not placed after a client begins receiving hospice services.",
        "This is a true statement, but it is not the priority nursing action.",
      ],
      educationalObjective:
        "It is very common for family members to become distressed when a terminally ill loved one refuses food. The nurse needs to explore their fears and concerns and help them identify other ways to express how they care.",
    },
    {
      id: "bcc3-q51",
      type: "single",
      question:
        "A client with renal failure recently started dialysis and is unable to work due to ongoing health problems. The client's spouse has started working for a cleaning service to replace the lost income. The dialysis nurse notices that the client has become withdrawn and increasingly frustrated by small inconveniences when coming to dialysis. Which is the most appropriate first response by the nurse?",
      choices: [
        '"How is your spouse\'s new job going?"',
        '"I notice that you seem frustrated."',
        '"It can take time to adjust to dialysis. We have a support group that can be helpful."',
        "\"It's normal to be angry when you can't work any longer.\"",
      ],
      answer: 1,
      choiceRationales: [
        "This response ignores the client's feelings and closes off an opportunity to assess the client's emotional state and the role change brought on by illness and the spouse's new job.",
        "The nurse has noticed a change in the client's behavior (likely related to role change and loss of financial independence) but has not assessed the contributing factors yet. An open-ended reflective statement expressing acceptance and willingness to listen is appropriate to begin this assessment before planning interventions.",
        "The source of the client's behavior change is not apparent at this point, so further assessment is needed. It is premature to intervene by recommending a support group.",
        "The nurse is assuming that the client is angry about inability to work, but the client has not said this. Further assessment is needed to understand the client's emotions and their source.",
      ],
      educationalObjective:
        "Chronic illness can result in role changes that influence the client's self-concept. The nurse can positively influence self-concept by empathizing, communicating acceptance, and assessing the client's feelings and perceptions on the issue.",
    },
    {
      id: "bcc3-q52",
      type: "single",
      question:
        "A home health nurse is visiting a 72-year-old client who had coronary artery bypass graft surgery 2 weeks ago. The client reports being forgetful and becoming teary easily. How should the nurse respond?",
      choices: [
        "\"Don't worry. You'll feel better in a few weeks.\"",
        '"How well are you sleeping at night?"',
        '"These symptoms can be common after major surgery. It will take 4-6 weeks to completely heal and start to feel normal again."',
        '"You may be experiencing depression. I\'ll call the health care provider and see if we can get a prescription for an antidepressant."',
      ],
      answer: 2,
      choiceRationales: [
        "The client will most likely feel better in a few weeks, but this statement is not therapeutic and does not really provide any useful information.",
        "This is good information for the nurse to have, but it does not directly relate to the client's issues of forgetfulness and becoming teary often.",
        "Clients who have undergone surgery (eg, CABG) may experience postoperative cognitive dysfunction (POCD), including memory impairment, concentration issues, and emotional lability/tearfulness. Most symptoms typically resolve after complete healing (4-6 weeks), though persistent cases should be reported.",
        "Two weeks postoperative is most likely too early for a diagnosis of depression. Depression can occur after a major illness or surgery, but antidepressants would be considered only for persistent symptoms.",
      ],
      educationalObjective:
        "The nurse should teach the client that possible memory impairment and problems with concentration, language comprehension, social integration, and emotional lability are common following major surgery. Symptoms typically resolve after 4-6 weeks or when healing is complete. Persistent problems should be reported to the health care provider.",
    },
    {
      id: "bcc3-q53",
      type: "single",
      question:
        "The nurse enters a client's room and finds that the client and spouse are crying. The spouse states that the health care provider just diagnosed the client with Alzheimer disease. What is the best response by the nurse?",
      choices: [
        '"Do you have any questions about the diagnosis?"',
        '"There are medications available to treat Alzheimer disease."',
        '"This new diagnosis must be frightening for you."',
        '"We can help you make decisions about your care."',
      ],
      answer: 2,
      choiceRationales: [
        "Questions or statements that prevent the client from expressing feelings (eg, changing the subject) when a client and family are trying to cope with a new diagnosis are not therapeutic and can block communication. Once the nurse understands the client's thoughts and feelings, information can be provided.",
        "Providing false reassurance is not therapeutic and can block communication. Stating that medications are available may lead to a false belief that Alzheimer disease can be cured.",
        "Reflecting is a therapeutic communication technique that reiterates the feeling, idea, or message conveyed by the client. It encourages emotional expression, conveys empathy and support, and encourages open communication during coping.",
        "A client diagnosed with Alzheimer disease may need assistance with care planning, but the nurse should first support the process of coping when the client receives the life-changing diagnosis.",
      ],
      educationalObjective:
        "When clients and families are faced with significant life changes, the nurse should support the process of coping by encouraging emotional expression. The nurse provides support by expressing empathy, actively listening, and encouraging therapeutic communication.",
    },
    {
      id: "bcc3-q54",
      type: "multiple",
      question:
        "The hospice nurse is providing end-of-life care to a client who is experiencing anorexia and cachexia. Which interventions are appropriate? Select all that apply.",
      choices: [
        "Allow the client to refuse food if not feeling hungry",
        "Ask if the client is experiencing any pain or nausea",
        "Involve the client in meal planning and food selection",
        "Plan for loved ones to share mealtimes with the client",
        "Provide oral care before and after meals to alleviate dry mouth",
      ],
      answer: [0, 1, 2, 3, 4],
      choiceRationales: [
        "Correct — See General Rationale below.",
        "Correct — See General Rationale below.",
        "Correct — See General Rationale below.",
        "Correct — See General Rationale below.",
        "Correct — See General Rationale below.",
      ],
      rationale:
        "[Note: The explanation provided in the source text for this question is duplicated from Question 53 and does not appear to be the correct rationale for this question. The original source text states:]\n\"Reflecting is a therapeutic communication technique that reiterates the feeling, idea, or message conveyed by the client. Therapeutic communication encourages the client and family to express feelings and thoughts, increases the nurse's understanding, and conveys support. Emotional expression is an important part of the coping process for the client and family. The nurse provides support by expressing empathy, actively listening, and encouraging open communication. Nontherapeutic responses can block communication by shifting the receiver's focus away from the expression of feelings and thoughts.\n\n(Option 1) Questions or statements that prevent the client from expressing feelings (eg, changing the subject) when a client and family are trying to cope with a new diagnosis are not therapeutic and can block communication. Once the nurse understands the client's thoughts and feelings, information can be provided.\n\n(Option 2) Providing false reassurance is not therapeutic and can block communication. A client and family may not fully understand the progression of Alzheimer disease immediately after receiving the diagnosis. Stating that medications are available to treat the disease may lead to a false belief that it can be cured.\n\n(Option 4) A client diagnosed with Alzheimer disease may need assistance with care planning, but the nurse should first support the process of coping when the client receives the life-changing diagnosis.\"",
      educationalObjective:
        "When clients and families are faced with significant life changes, the nurse should support the process of coping by encouraging emotional expression. The nurse provides support by expressing empathy, actively listening, and encouraging therapeutic communication.",
    },
    {
      id: "bcc3-q55",
      type: "single",
      question:
        "The nurse is providing first aid at an outdoor festival when a client reports dizziness and weakness. The client is flushed, sweating, nauseated, and slightly tachycardic. Which action is most appropriate at this time?",
      choices: [
        "Call emergency medical services and place ice packs on the client's axilla and groin",
        "Encourage the client to leave the venue to visit a health care provider",
        "Evaluate whether the client may be intoxicated",
        "Move the client to an air-conditioned booth and provide a cool sports drink",
      ],
      answer: 3,
      choiceRationales: [
        "If the client's temperature continues to rise after moving to cooler temperatures, ice packs placed on the axilla and groin may help to dissipate heat; further medical help may be necessary.",
        "The client should not leave until the symptoms subside, especially if driving. It is not necessary to have the client visit a health care provider if symptoms resolve.",
        "Assessment can be continued once the client has been moved to a cooler environment and provided with hydration. Alcohol consumption may compound heat exhaustion but does not change initial management of the client.",
        "These manifestations indicate heat exhaustion (volume depletion and electrolyte imbalance from prolonged heat exposure). The client should be moved to cooler temperatures and given a cool electrolyte-containing beverage or water to lower body temperature and prevent progression to heat stroke.",
      ],
      educationalObjective:
        "Initial management of heat exhaustion includes moving the client from the heat to a cooler area and providing a cool, electrolyte-containing sports drink or water. Early intervention in heat exhaustion can prevent the development of heat stroke, a potentially fatal condition leading to brain and additional organ damage.",
    },
    {
      id: "bcc3-q56",
      type: "multiple",
      question:
        "The nurse is caring for a client with partial hearing loss. Which of the following actions will promote effective communication? Select all that apply.",
      choices: [
        "Dim lights to prevent overstimulation",
        "Directly face the client when speaking",
        "Ensure hearing aids are properly applied",
        "Provide written information to supplement conversation",
        "Raise voice to speak loudly to the client",
      ],
      answer: [1, 2, 3],
      choiceRationales: [
        "The room lights should be kept at normal levels so the speaker's lips and face are well illuminated.",
        "Directly facing the client makes it easier for the client to lip-read.",
        "Ensuring that hearing aids are applied and functional before speaking to the client improves hearing clarity.",
        "Providing written material helps supplement conversation.",
        "The nurse should direct speech toward the client's less-affected ear and should speak at normal volume. Raising the voice to speak loudly creates a higher pitch that is harder to understand.",
      ],
      rationale:
        "When speaking to a client with hearing impairment, it is important for the nurse to establish techniques that promote effective communication, including:\n• Obtaining a professional sign language interpreter if the client communicates with sign language\n• Visibly gaining the client's attention before speaking to avoid startling the client\n• Using facial expressions and hand gestures to help emphasize talking points",
      educationalObjective:
        "When speaking to a client with hearing impairment, the nurse should directly face the client, ensure that hearing aids are applied, provide written material to supplement conversation, keep the room lights on, and speak at a normal volume toward the less-affected ear.",
    },
    {
      id: "bcc3-q57",
      type: "single",
      question:
        "The nurse is caring for a client with a feeding tube that has become obstructed. Which intervention should the nurse implement first to unclog the tube?",
      choices: [
        "Flush and aspirate the tube with warm water",
        "Instill a digestive enzyme solution into the tube",
        "Instill cola or cranberry juice into the tube",
        "Use a small-barrel syringe to flush the tube",
      ],
      answer: 0,
      choiceRationales: [
        "The nurse should first attempt to dislodge the clogged contents by using a large-barrel syringe to flush and aspirate warm water in a back-and-forth motion through the tube. Immediate intervention improves success.",
        "If a feeding tube cannot be unclogged with warm water, the nurse may then attempt to use a commercial digestive enzyme declogging kit (dwell 30 min to 1 hour before flushing/aspirating).",
        "Instilling a carbonated beverage (eg, dark cola) or cranberry juice into a clogged feeding tube is not appropriate. The acidity of either liquid can worsen an obstruction, and the dark color may mask gastrointestinal bleeding.",
        "Flushing a feeding tube with a small-barrel syringe can create too much pressure and rupture the tube.",
      ],
      educationalObjective:
        "When a feeding tube becomes clogged, the nurse should first attempt to unclog the tube by using a large-barrel syringe to flush and aspirate warm water in a back-and-forth motion through the tube. A digestive enzyme solution may help if warm water flushing is not effective.",
    },
    {
      id: "bcc3-q58",
      type: "multiple",
      question:
        "An unlicensed assistive personnel (UAP) is aiding a client recovering from a right-sided cerebrovascular accident with resulting mild oropharyngeal dysphagia. The client has been placed on a dysphagia diet. Which actions require intervention by the registered nurse? Select all that apply.",
      choices: [
        "The UAP adds milk to mashed potatoes to make them thinner",
        "The UAP encourages the client to occasionally turn the head to the left",
        "The UAP helps the client sit in an upright position",
        "The UAP places food on the strong side of the client's mouth",
        "The UAP puts a straw in a fruit smoothie to prevent spilling",
      ],
      answer: [0, 4],
      choiceRationales: [
        "Requires intervention — Adding milk to mashed potatoes alters the consistency; if the consistency is too thin, the client will be at increased risk of aspiration.",
        "Appropriate — A client with a right-sided CVA may have left-sided hemianopsia; turning the head helps the client see everything on the plate.",
        "Appropriate — Having the client sit upright at a 90-degree angle reduces aspiration risk.",
        "Appropriate — Placing food on the stronger side of the mouth aids in bolus formation.",
        "Requires intervention — Using a straw for drinking liquids might cause increased swallowing difficulty and choking. Controlling liquid intake through a straw is more difficult than drinking straight from a cup or glass.",
      ],
      rationale:
        "Clients with dysphagia are at risk for aspiration and aspiration pneumonia. Dietary modifications and swallowing rehabilitation measures can reduce the risk of aspiration in clients who can tolerate oral feedings:\n• Modification of food consistency (pureed, mechanically altered, soft)\n• Thickened liquids\n• Having the client sit upright at a 90-degree angle\n• Placing food on the stronger side of the mouth to aid in bolus formation\n• Tilting the neck slightly to assist with laryngeal elevation and closure of the epiglottis",
      educationalObjective:
        "Measures for reducing the risk of aspiration for clients with dysphagia include diet modification (pureed, mechanically altered, soft), thickened liquids, positioning the client in an upright position, placing food on the stronger side of the mouth, and flexing the chin slightly downward. A client with visual impairment should be reminded to turn the head from time to time while eating.",
    },
    {
      id: "bcc3-q59",
      type: "single",
      question:
        "The unit implemented a quality improvement program to address client pain relief. Which set of criteria is the best determinant that the goal has been met?",
      choices: [
        "Chart audits found clients' self-reported pain scores improved by 10%",
        "Number of narcotics used on the unit increased by 20%",
        "Positive comments on returned client satisfaction surveys increased by 30%",
        "Survey found that 90% of the nurses believed clients had better pain control",
      ],
      answer: 0,
      choiceRationales: [
        "Measurements should be objective, rather than subjective, using evidence-based criteria when applicable. Chart audits showing a 10% improvement in self-reported pain scores are objective, retrospective measurements of a positive change.",
        "This increase in use could be attributed to many other factors, including difference in the number or type of clients on the unit and theft of the narcotics. In addition, clients may obtain pain relief by alternate means.",
        "These are subjective criteria without clarity on survey return percentage or whether positive comments specifically addressed pain relief.",
        "This is a subjective perception on the part of the nurses that may or may not be accurate.",
      ],
      educationalObjective:
        "The outcomes of a quality improvement program should be objective and measureable.",
    },
    {
      id: "bcc3-q60",
      type: "single",
      question:
        'A client with advanced multiple sclerosis (MS) has been a resident in a nursing home for the past 2 years. One day, the client tells the nurse, "I want to get out of here and try living in my own home." What is the best response by the nurse?',
      choices: [
        '"Do you have family or friends who could take care of you?"',
        '"I\'ll make a referral to the local home care agency in your area."',
        '"It will be very difficult to manage your care at home."',
        '"Tell me how you think your life would be different if you moved from here."',
      ],
      answer: 3,
      choiceRationales: [
        "This is important information to obtain when planning the discharge of a client who needs care at home; however, it is not the priority assessment.",
        "This would be an appropriate nursing action after the nurse has discussed and assessed the reasons why the client wants to return home.",
        "This is an appropriate response as it presents the reality of the client's situation, but it is not the priority response.",
        'Before any discussion or planning can take place, the nurse needs to determine why the client wants to leave and whether something happened in the facility. Avoiding nontherapeutic "why" or "yes/no" questions and using the therapeutic technique of exploring encourages the client to discuss thoughts, feelings, and reasons.',
      ],
      educationalObjective:
        "Exploring is a therapeutic communication technique that will facilitate further assessment of a particular subject or experience. It is a technique that is especially helpful when a client makes a statement or presents a topic that alerts the nurse that there could be additional information beyond the surface of the initial communication.",
    },
    {
      id: "bcc3-q61",
      type: "single",
      question:
        "A client is undergoing chest tube placement in the emergency department after being involved in a motor vehicle collision. The client's spouse arrives and demands to be with the client. Which action should the nurse take?",
      choices: [
        "Allow the spouse in the room, out of the way of care providers, and explain the events occurring with the client",
        "Assist the spouse in observing outside the room through a window and have a chaplain explain the care being provided",
        "Explain the client's condition, but inform the spouse that entering the room is not allowed until the client is stabilized",
        "Inform the spouse that being in the room during procedures is unsafe for the client, and escort the spouse to the waiting area",
      ],
      answer: 0,
      choiceRationales: [
        "Family member presence at bedside during invasive procedures or resuscitation supports psychosocial care, helps the support person better understand the client's condition, and reduces anxiety. The nurse should facilitate family presence when possible and explain the events occurring.",
        "Requiring family members to watch through the window rather than at the bedside may increase stress and impair coping, and chaplains are not trained to explain medical or surgical interventions.",
        "Denying presence may be appropriate if there are uncontrollable outbursts, interference with care, or safety risks, but when possible the nurse should offer bedside presence.",
        "Although some professionals express concern that support person presence may negatively impact outcomes, there is no evidence for this claim.",
      ],
      educationalObjective:
        "The presence of family members during invasive procedures supports the psychosocial needs of the client and family. The nurse should reinforce family presence at bedside and provide information to the client's support person about the care being provided.",
    },
    {
      id: "bcc3-q62",
      type: "single",
      question:
        "The family of a terminally ill, dying client verbalizes concern that the client is becoming dehydrated due to poor fluid intake. When the family asks the nurse about administering IV fluids, the nurse's response is based on an understanding of which statement?",
      choices: [
        "Providing artificial hydration at the end of life will make the client feel more comfortable",
        "The decision whether to provide artificial hydration should consider client preferences and goals",
        "The health care provider will prescribe artificial hydration when the client can no longer swallow",
        "Withholding artificial hydration at the end of life speeds up the dying process",
      ],
      answer: 1,
      choiceRationales: [
        "Artificial hydration does not seem to help dying clients feel more comfortable, and IV fluids could cause distressful symptoms such as respiratory distress, vomiting and diarrhea, and the need for urinary catheterization.",
        "Ethical principles dictate that client preferences should be respected and that clients/family members have the right to make decisions about artificial nutrition and hydration at the end of life based on individual goals.",
        "The majority of hospice and palliative health care providers do not recommend routine administration of artificial hydration.",
        "There is no evidence that withholding artificial hydration at the end of life speeds up the dying process. Research indicates that dying clients who do not receive artificial hydration live just as long as those who do receive IV fluids.",
      ],
      educationalObjective:
        "The majority of hospice and palliative health care providers do not recommend routine administration of artificial hydration; however, client preferences should be respected – clients/family members have the right to make decisions.",
    },
    {
      id: "bcc3-q63",
      type: "single",
      question:
        'The client screams at the nurse, "You are all incompetent here! I have been waiting for 2 hours!" How should the nurse respond initially?',
      choices: [
        '"I know you are upset, but I will have to call security if you continue to scream."',
        '"I see that you are frustrated, but the delay cannot be avoided."',
        '"It is upsetting to wait so long. How can I best help you?"',
        '"The wait is long today, but you will receive quality, unhurried care when it is your turn."',
      ],
      answer: 2,
      choiceRationales: [
        "Security may be called if the client appears to be losing control or is a risk to self or others. However, initially calling security or using an authoritative approach may further escalate the situation and does not address the client's concern.",
        "In this option the client's feelings are validated, but a defensive statement follows, making the client feel unheard and showing no willingness to seek a solution.",
        "Validating the client's feelings and offering self convey concern and respect, establishing a therapeutic dialogue and helping diffuse negative emotions.",
        "In this option the client's feelings are validated, but a defensive statement follows. This does not indicate that the nurse is willing to seek a solution.",
      ],
      rationale:
        "Nontherapeutic communication techniques to avoid:\n• Asking personal questions: Gathering info out of personal curiosity\n• Giving personal opinions: Taking away client decision-making\n• Changing the subject: Shows lack of empathy & stalls communication\n• Automatic responses: Stereotyped statements or cliches\n• False reassurance: Offering hope when the outcome is unsure\n• Asking for explanations: 'Why' questions that feel testing or accusing\n• Approval or disapproval: Imposing personal values or beliefs\n• Defensive responses: Avoiding/challenging criticism\n• Arguing: Challenging or disagreeing with the client's thoughts",
      educationalObjective:
        "When a client is angry and upset, therapeutic communication skills such as giving recognition, validating feelings, and offering self may help deescalate the situation. The nurse should not initially ignore the client, use threats or cite rules, or make defensive statements.",
    },
    {
      id: "bcc3-q64",
      type: "single",
      question:
        "A home health nurse visits a client with Alzheimer disease. The caregiver appears frustrated and reports that the client has been persistently restless and agitated. Which nursing action is the priority at this time?",
      choices: [
        "Ask about the client's recent bowel and bladder habits",
        "Assess the home for sources of excessive noise",
        "Provide information about respite and adult day care",
        "Review behavior-management techniques with caregiver",
      ],
      answer: 0,
      choiceRationales: [
        "Behavioral changes (eg, agitation, aggression, resistance to care) in AD often result from an inability to identify a physical stressor such as pain, elimination issues (eg, constipation), or trouble eating. Priority is identifying and solving basic physiological needs (Maslow hierarchy).",
        "Environmental stressors (eg, excessive noise, overstimulation) may cause behavioral changes such as agitation or restlessness in clients with AD and should be addressed after intervening to meet the client's basic needs.",
        "Caregiver support is essential to client care, especially in the home health environment. After addressing the client's needs, the nurse should provide information about community support groups, respite care, and adult day care to help reduce caregiver fatigue.",
        "The nurse should use behavioral-management techniques (eg, reassurance, distraction, redirection) to assist with deescalation. However, the nurse must assess for and address sources of agitation first.",
      ],
      educationalObjective:
        "When caring for a client with Alzheimer disease who has increasing or persistent behavioral changes, the nurse should first assess for possible physical stressors such as pain or problems with elimination or eating.",
    },
    {
      id: "bcc3-q65",
      type: "multiple",
      question:
        "The nurse is interviewing a non-English-speaking client. Which best practices will the nurse use when working with a professional medical interpreter for clients of limited English proficiency? Select all that apply.",
      choices: [
        "Address the interpreter directly",
        "Ask the client's adult child to translate",
        "Hold a pre-conference with the interpreter",
        "Identify any gender preferences",
        "Speak in short sentences",
      ],
      answer: [2, 3, 4],
      choiceRationales: [
        "The nurse should speak directly to the client, not the interpreter.",
        "A family member or friend may not have the vocabulary, knowledge, or skills to provide the best communication for the client. Untrained interpreters may omit or simplify critical pieces of information if they do not understand the terminology.",
        "Hold a pre-conference with the medical interpreter to review the goals of the interview.",
        "The nurse should be mindful of any gender preferences to ensure the client is comfortable speaking with the interpreter.",
        "Speak in short sentences, pausing to allow the interpreter to speak.",
      ],
      rationale:
        "Title IV of the Civil Rights Act of 1964 initiated national standards for appropriate care of culturally diverse clients. Clients with limited English proficiency have the right to receive medical interpreter services free of charge.\n\nBest practices when working with an interpreter:\n• Address the client directly in the first person\n• Speak in short sentences, pausing to allow the interpreter to speak\n• Ask only one question at a time\n• Avoid complex issues, idioms, jokes, and medical jargon\n• Hold a pre-conference with the medical interpreter to review the goals of the interview\n• Use a qualified professional interpreter whenever possible",
      educationalObjective:
        "When working with a medical interpreter, the nurse should apply best practices to maximize communication and understanding with the client. Key practices include speaking to the client directly; using short, simple sentences; avoiding the use of family members as interpreters; and being mindful of cultural, gender, or age preferences.",
    },
  ],
};
