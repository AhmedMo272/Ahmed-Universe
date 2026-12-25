from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from pathlib import Path

out = Path("/mnt/data/revised_cvs")
out.mkdir(exist_ok=True)

NAME = "AHMED MOHAMED AHMED"
CONTACT = (
    "Cairo, Egypt | +20 1091616915 | +20 1146900990\n"
    "ahmedmadamohamed0@gmail.com | linkedin.com/in/ahmed-mohamed-123900271\n"
    "github.com/AhmedMo272 | behance.net/ahmedmohamed646 | ahmeduniverse.vercel.app"
)
EDU = "B.Sc. Computer Science | Modern Academy, Faculty of Computer Science | October 2023 – August 2027"
LANG = "Arabic (Native) | English (Intermediate) | German (Beginner)"
COURSES = "Front-End Diploma — Route Academy | React Diploma — IT Gate Academy | Flutter Diploma — Div Academy | MINT Program — EGYBANK"

def init_doc(headline, summary):
    d = Document()
    s = d.sections[0]
    s.top_margin = Inches(.48); s.bottom_margin = Inches(.48)
    s.left_margin = Inches(.62); s.right_margin = Inches(.62)
    st = d.styles["Normal"]
    st.font.name = "Arial"; st._element.rPr.rFonts.set(qn("w:eastAsia"), "Arial")
    st.font.size = Pt(8.4)
    st.paragraph_format.space_after = Pt(1.4)
    st.paragraph_format.line_spacing = 1.0
    for n in ("Heading 1", "Heading 2"):
        x=d.styles[n]; x.font.name="Arial"; x._element.rPr.rFonts.set(qn("w:eastAsia"),"Arial")
        x.font.color.rgb=RGBColor(31,78,121); x.font.bold=True
    d.styles["Heading 1"].font.size=Pt(9.7)
    d.styles["Heading 1"].paragraph_format.space_before=Pt(5)
    d.styles["Heading 1"].paragraph_format.space_after=Pt(1.5)
    p=d.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER
    r=p.add_run(NAME); r.bold=True; r.font.size=Pt(15); r.font.color.rgb=RGBColor(31,78,121)
    p=d.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER
    r=p.add_run(headline); r.bold=True; r.font.size=Pt(9)
    p=d.add_paragraph(); p.alignment=WD_ALIGN_PARAGRAPH.CENTER
    r=p.add_run(CONTACT); r.font.size=Pt(7.2)
    d.add_heading("PROFESSIONAL SUMMARY",1); d.add_paragraph(summary)
    return d

def section(d, name): d.add_heading(name.upper(),1)
def job(d, title, dates):
    p=d.add_paragraph(); p.paragraph_format.keep_with_next=True
    r=p.add_run(title); r.bold=True
    rr=p.add_run(" | "+dates); rr.italic=True; rr.font.color.rgb=RGBColor(90,90,90)
def b(d, txt):
    p=d.add_paragraph(style="List Bullet")
    p.paragraph_format.left_indent=Inches(.16); p.paragraph_format.first_line_indent=Inches(-.1)
    p.paragraph_format.space_after=Pt(.7)
    p.add_run(txt)
def ptxt(d, txt): d.add_paragraph(txt)
def note(d, txt):
    p=d.add_paragraph(); p.paragraph_format.space_before=Pt(3)
    r=p.add_run(txt); r.italic=True; r.font.size=Pt(7); r.font.color.rgb=RGBColor(100,100,100)

fitout = [
"Helped shape FIT-OUT SCHOOL from its initial concept, contributing to brainstorming, training-plan design, program timelines, presentations, and execution planning.",
"Coordinated with designers on the initiative's visual identity and supported the marketing team with campaign planning and social media content.",
"Prepared sponsorship packages, communicated with prospective sponsors, aligned proposed benefits and deliverables, and coordinated expectations between the organization and partners.",
"Contributed to the FIT-OUT SCHOOL website, creating an online presence for the program and supporting its registration process.",
"Coordinated physical event logistics and branded materials, including roll-ups, banners, engineer/team vests, and the FIT-OUT SCHOOL booth at Cairo Design Week.",
"Monitored training budget activities and student payment transactions; currently preparing program documentation and developing potential university partnership opportunities through Nucolab. Partnerships are in progress, not yet secured."
]
msp = [
"Led a university technology community spanning 16 tracks and 68+ technical sessions, contributing to approximately 1,000 member and delegate outcomes during the season.",
"Coordinated track leaders and teams, supported program delivery, and managed collaborations with organizations and major event partners.",
"Helped develop and launch the MSP CU website and an online registration/management system for the community football tournament.",
"Previously served as HR Director, leading a 30-member team, supporting recruitment and interviews, and contributing to performance evaluation and team development."
]
rahal_project = [
"Identified repetitive manual work in preparing recurring interior-design quotations: terms were rewritten and Photoshop layouts rebuilt when items, prices, supervision fees, discounts, or taxes changed.",
"Considered spreadsheet-based alternatives but needed a reusable workflow that could also produce a professional, client-facing quotation.",
"Designed and built a web-based quotation workflow for personal use, including a reusable terms library, configurable quotation items and prices, supervision fees, discount and tax options, automatic calculations, and print-ready output.",
"Implemented the application using React and Vite, with Google Apps Script and Google Sheets supporting backend operations and data storage.",
"Built to reduce repetitive data entry and manual calculation effort and improve consistency; time savings and wider company adoption have not been formally measured.",
"Live application: https://rahal-quotation-manager.vercel.app/"
]
lunaria = [
"Designed and developed an interactive cinema-booking experience around the idea of making the booking journey feel like entering a cinema, rather than presenting a conventional movie-list interface.",
"Integrated the TMDB API to retrieve and display current movie information, posters, backdrops, and trailers.",
"Built responsive React interfaces and cinematic transitions with Framer Motion, including scroll-driven storytelling.",
"Created distinct cinema experience environments (Classic, IMAX, 4DX, and DEEP), with interactive multi-seat selection and a booking summary.",
"Live: https://lunariacinema.vercel.app/ | GitHub: github.com/AhmedMo272/lunariacinema"
]

# PRODUCT CV
d=init_doc(
"ASPIRING PRODUCT MANAGER | PRODUCT THINKING | BUSINESS & TECHNOLOGY",
"Computer Science student interested in the intersection of business, technology, and user experience. Experienced in identifying workflow problems, translating practical needs into digital solutions, and coordinating cross-functional initiatives. Built a live internal quotation workflow application after identifying repetitive work in a real business process; also developed interactive React projects and contributed to FIT-OUT SCHOOL from concept through operations. Seeking Associate Product Manager, Product Specialist, Product Analyst, or Junior Business Analyst opportunities."
)
section(d,"Experience")
job(d,"Executive Director | FIT-OUT SCHOOL — Rahal Designs","May 2026 – Present | Seasonal, hybrid")
for x in fitout: b(d,x)
job(d,"Project Event Coordinator | Creators Hub","June 2026 – October 2026 | Full-time, hybrid")
b(d,"Contributed to planning the proposed Content Creators Summit Egypt 2027, including early concept development, planning coordination, timelines, stakeholder follow-up, and venue discussions.")
b(d,"The project was paused during planning after reaching the venue-discussion stage; vendor engagement and event execution did not take place.")
job(d,"President | Microsoft Student Partners, Cairo University","September 2025 – September 2026")
for x in msp[:3]: b(d,x)
job(d,"Data Entry Specialist / Interior Design Operations | Rahal Designs","April 2026 – Present | Project-based, remote")
b(d,"Support project-based data updates and quotation preparation, organizing measurements, descriptions, and pricing information for interior-design work.")
job(d,"Data Entry Specialist | Rahal Designs","June 2025 – September 2025 | Full-time")
b(d,"Recorded construction and modification measurements for residential and commercial design projects; prepared visual project scripts in Photoshop and coordinated pricing and documentation with the project manager and contractors.")
job(d,"HR Recruitment Intern | Career 180","January 2025 – February 2025")
b(d,"Supported the Egypt Career Summit 2025 recruitment process through candidate filtering, interview scheduling, and conducting interviews with the team; contributed to a process involving 2,500+ applicants, approximately 450 interviews, and 360 selected organizers.")
section(d,"Selected Product & Digital Projects")
job(d,"Rahal Quotation Manager | Workflow Improvement Application","2026 | Live")
for x in rahal_project: b(d,x)
job(d,"Lunaria Cinema | Interactive Cinema Booking Experience","React, JavaScript, Framer Motion, TMDB API")
for x in lunaria: b(d,x)
job(d,"FIT-OUT SCHOOL Website | Registration Platform","React, JavaScript, HTML, CSS")
b(d,"Contributed to the program website and registration experience, including responsive interfaces, form validation, file-upload handling, and WhatsApp integration.")
b(d,"Live: https://fit-outschool.vercel.app/ | GitHub: github.com/AhmedMo272/Fit-OutSchool")
job(d,"MSP CU Website | Community Registration Platform","React, JavaScript, HTML, CSS")
b(d,"Developed and deployed a responsive community website to support registrations and event participation, designed to handle hundreds of users.")
b(d,"Live: https://msp-cu.vercel.app/ | GitHub: github.com/AhmedMo272/MSP-Website")
section(d,"Education")
ptxt(d,EDU)
section(d,"Skills")
ptxt(d,"Product & Business: Problem identification, workflow analysis, user-focused problem solving, process improvement, requirements thinking, stakeholder communication, prioritization fundamentals.")
ptxt(d,"Technical: React.js, JavaScript, HTML5, CSS3, Bootstrap, Framer Motion, REST API integration, Google Apps Script, Google Sheets, C++.")
ptxt(d,"Tools: Figma, Adobe Photoshop, Adobe Illustrator, Microsoft Word, PowerPoint, Excel.")
section(d,"Courses & Languages")
ptxt(d,COURSES); ptxt(d,LANG)
note(d,"Review before applying: verify the 2,500+ applicant figure and the exact scope of the HR recruitment contribution. Add any missing project dates only when confirmed.")
d.save(out/"Ahmed_Mohamed_Product_Management_CV_Revised.docx")

# PROJECT CV
d=init_doc(
"PROJECT COORDINATOR | PROJECT OPERATIONS | STAKEHOLDER & TEAM COORDINATION",
"Computer Science student with experience coordinating initiatives from early concept and planning through stakeholder follow-up and operational delivery. As Executive Director of FIT-OUT SCHOOL, contributed to program planning, timelines, sponsorship packages, marketing coordination, digital registration, logistics, and training budget monitoring. Previously led a university technology community and supported event projects involving multiple teams and partners. Seeking Project Coordinator, Junior Project Manager, PMO Assistant, or Technology Project Coordinator opportunities."
)
section(d,"Project & Leadership Experience")
job(d,"Executive Director | FIT-OUT SCHOOL — Rahal Designs","May 2026 – Present | Seasonal, hybrid")
for x in fitout: b(d,x)
job(d,"Project Event Coordinator | Creators Hub","June 2026 – October 2026 | Full-time, hybrid")
b(d,"Contributed to planning the proposed Content Creators Summit Egypt 2027, supporting early concept development, planning coordination, timelines, stakeholder follow-up, and venue discussions.")
b(d,"Project activity was paused during planning after reaching the venue-discussion stage; the event was not delivered.")
job(d,"President | Microsoft Student Partners, Cairo University","September 2025 – September 2026")
for x in msp: b(d,x)
section(d,"Additional Professional Experience")
job(d,"Data Entry Specialist / Interior Design Operations | Rahal Designs","April 2026 – Present | Project-based, remote")
b(d,"Support project-based data updates and quotation preparation, organizing measurements, descriptions, and pricing information.")
job(d,"Data Entry Specialist | Rahal Designs","June 2025 – September 2025 | Full-time")
b(d,"Recorded project measurements, prepared Photoshop-based visual scripts, coordinated pricing information with the project manager, and prepared documents for contractor review.")
job(d,"Data Entry | Career 180 — Egypt Career Summit, 9th Edition","March 2026 – April 2026")
b(d,"Uploaded and maintained event website information, including 200+ speakers and 100+ partners and sponsors, and coordinated the online agenda for talks, panels, and sessions.")
section(d,"Process Improvement & Digital Projects")
job(d,"Rahal Quotation Manager | Internal Workflow Improvement Application","2026 | Live")
for x in rahal_project: b(d,x)
job(d,"FIT-OUT SCHOOL Website | Registration Platform","React, JavaScript, HTML, CSS")
b(d,"Contributed to the website and registration workflow, including responsive interfaces, form validation, file uploads, and WhatsApp integration. Live: https://fit-outschool.vercel.app/")
job(d,"MSP CU Website | Community Platform","React, JavaScript, HTML, CSS")
b(d,"Developed and deployed a responsive community registration website designed to support hundreds of users. Live: https://msp-cu.vercel.app/")
section(d,"Selected Event Operations")
for x in [
"SHE CAN TECH & AI 2026 — Partners & Sponsors Team Leader; led partner-area operations and coordinated on-ground movement.",
"Impact Her by Carerha — Crowd Team Leader; supervised the crowd team and coordinated attendee flow.",
"EVs Electrify Egypt Summit 2025 — Flow Team Leader; led attendee-flow operations.",
"Huawei ITB Recruitment Expo (HIRE 7) — Backstage Screen Control; coordinated screen content and visual transitions with AV suppliers.",
"Femi Tech Egypt — Registration Team; supported check-in for 4,000+ attendees.",
"The Games by In The Zone — handled live results and reporting for 64 matches.",
"Partille World Cup Cairo — supported match operations, reporting, and official documentation during a three-day tournament.",
"Iftar Zayed — supported operations for an event serving 7,000+ children."
]: b(d,x)
section(d,"Education & Skills")
ptxt(d,EDU)
ptxt(d,"Project Coordination: Timeline and task coordination, documentation, stakeholder communication, team coordination, operational follow-up, logistics, sponsor coordination.")
ptxt(d,"Business & Operations: Process improvement, workflow analysis, budget and transaction monitoring, partnership development, event operations.")
ptxt(d,"Technical: React.js, JavaScript, HTML5, CSS3, Google Apps Script, Google Sheets, C++, Figma.")
ptxt(d,COURSES); ptxt(d,LANG)
note(d,"Review before applying: ensure event years are correct, and only retain responsibilities you can explain with specific examples.")
d.save(out/"Ahmed_Mohamed_Project_Management_CV_Revised.docx")

# EVENT CV
d=init_doc(
"EVENT COORDINATOR | EVENT OPERATIONS | PARTNERSHIPS & TEAM LEADERSHIP",
"Event operations and project coordination professional with experience contributing to training programs and events from early planning through sponsor coordination, marketing support, registration, logistics, and on-ground delivery. As Executive Director of FIT-OUT SCHOOL, contributed to program development, sponsor packages, digital registration, budget and transaction monitoring, and booth logistics. Also led teams and supported attendee, speaker, partner, and competition operations across conferences, summits, and community events."
)
section(d,"Event Leadership & Program Development")
job(d,"Executive Director | FIT-OUT SCHOOL — Rahal Designs","May 2026 – Present | Seasonal, hybrid")
for x in fitout: b(d,x)
job(d,"Project Event Coordinator | Creators Hub","June 2026 – October 2026 | Full-time, hybrid")
b(d,"Contributed to early planning for the proposed Content Creators Summit Egypt 2027, including concept and planning coordination, timelines, stakeholder follow-up, and venue discussions.")
b(d,"The project was paused during planning before vendor engagement and event execution.")
job(d,"President | Microsoft Student Partners, Cairo University","September 2025 – September 2026")
b(d,"Led a university technology community with 16 tracks and 68+ sessions, contributing to approximately 1,000 member and delegate outcomes.")
b(d,"Coordinated track teams, partnerships, and community initiatives; supported collaborations with major events and organizations.")
section(d,"Selected Event Operations Experience")
event_rows=[
("SHE CAN TECH & AI 2026 | Partners & Sponsors Team Leader","November 2026","Led the team managing the partnerships and sponsorship area, coordinating partner movement and on-ground operations."),
("Huawei ITB Recruitment Expo (HIRE 7) | Backstage Screen Control","October 2026","Coordinated screen content with AV suppliers, including slides, videos, speaker cards, and visual transitions."),
("Impact Her by Carerha | Crowd Team Leader","March 2026","Led crowd operations, supervised team activity, and coordinated attendee flow."),
("The Games by In The Zone | Play Station Team","May 2026","Handled results and live reporting for 64 competitive matches."),
("Young Theater Festival | Indoor Theater Team","May 2026","Coordinated attendees and supported participant engagement inside theater halls."),
("Partille World Cup Cairo | Competition Team","April 2026","Supported match operations, reporting, referee/manager sign-off, and team-lineup collection during a three-day tournament."),
("EVs Electrify Egypt Summit | Flow Team Leader","December 2025","Led attendee-flow operations and managed on-ground movement."),
("Femi Tech Egypt | Registration Team","July 2025","Supported registration and check-in for 4,000+ attendees."),
("Social Education Summit | Stage Team","June 2025","Coordinated speakers and managed stage transitions."),
("Iftar Zayed | Operations Team","March 2025","Supported operations for an event serving 7,000+ children."),
("HELM at Unity Cup | Court Team Leader","November 2024","Led activities supporting participation of individuals with disabilities during competitions.")
]
for t,dt,desc in event_rows:
    job(d,t,dt); b(d,desc)
section(d,"Additional Event Experience")
ptxt(d,"GMind Educational Day 2026 (VR activation); HYROX Egypt 2026 (competition judging and flow); Alpha X competitions in 2025–2026 (judging and operations); Cairo Design Week 2026 (FIT-OUT SCHOOL booth activation); Huawei HIRE 6 (registration and attendee flow); Forum of Investment Experts in Securities (registration for 200+ students); Empowerment & Building Conference (VIP support); Data Science Conference MENA (attendee flow); Cairo Marathons (runner and crowd guidance); Blissify — Egypt Career Summit 2025 (interview-area and registration support); HELM at SEED'3 Graduation Party (event logistics).")
section(d,"Additional Work Experience")
job(d,"Data Entry | Career 180 — Egypt Career Summit, 9th Edition","March 2026 – April 2026")
b(d,"Maintained event website information, including 200+ speakers and 100+ partners and sponsors, and coordinated the online agenda for talks, panels, and sessions.")
job(d,"Data Entry Specialist / Interior Design Operations | Rahal Designs","April 2026 – Present | Project-based, remote")
b(d,"Support project-based data updates and quotation preparation.")
section(d,"Education & Skills")
ptxt(d,EDU)
ptxt(d,"Event Operations: Event planning support, registration, attendee flow, stage coordination, speaker support, VIP reception, crowd management, logistics, booth activation.")
ptxt(d,"Leadership & Partnerships: Team leadership, volunteer coordination, sponsor communication, partnership development, stakeholder communication, budget monitoring.")
ptxt(d,"Tools: Microsoft Office, Google Sheets, Adobe Photoshop, Adobe Illustrator, Figma.")
ptxt(d,COURSES); ptxt(d,LANG)
note(d,"Review before applying: confirm the exact year for every Alpha X event, and retain only the event entries whose responsibilities you can confidently explain.")
d.save(out/"Ahmed_Mohamed_Event_Management_CV_Revised.docx")

print("Created revised editable Word CVs:")
for f in sorted(out.glob("*.docx")):
    print(f"{f.name} — {f.stat().st_size:,} bytes")
