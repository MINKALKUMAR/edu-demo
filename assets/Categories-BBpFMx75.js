import{r as g,j as e}from"./index-B_4CgSBE.js";function h(){const t={black:"#0F0F0F",gold:"#D6BD68",white:"#F8F8F8"},s=[{title:"Higher Education Awards",items:["Excellence in Student Outreach, Engagement and Digital Innovation 2026","Excellence in Digital Education and Innovation 2026","Most Promising University/Institute in R&D (Research & Development) 2026","Remarkable Contribution in Online Learning and Digital Practices 2026","Innovation in Higher Education and Skills Enhancement 2026","Outstanding University/Institute in Learning Initiative and Skill Development 2026","Outstanding University/Institute in Innovative Teaching and Learning Practices 2026","Most Impactful University/Institute in Digital Infrastructure 2026","Most Emerging University/Engineering Institute 2026","Outstanding University/Institute with Excellent Infrastructure and Green Campus Initiative 2026","Outstanding University/Institute in Digital Innovation, Technology and Best Practices 2026","CSR Excellence in Higher Education 2026","Most Impactful Contribution for Global Outreach and Exchange Program 2026","Most Innovative University/Institute in Global Collaboration through Digital Learning 2026","Most Emerging Startup University 2026","Remarkable Contribution in Curriculum Development and Online Teaching 2026","Most Promising University/Institute in Digital Transformation 2026","Most Promising B-School of the Year 2026","Most Promising Corporate-Governed University 2026","Innovative Practices for Academic Excellence in Higher Education","Outstanding Institute/University in Smart Class Initiative 2026","Outstanding University in Training & Placements 2026","Most Emerging University/Institute in India","Most Promising University in Curriculum Design and Development 2026","E-Campus Award for the Year 2026","Remarkable Contribution in Distance Learning Education","Most Promising Medical Institute/University for the Year 2026","Most Promising Institute/University in India","Outstanding Engineering Institute for Student Outreach and Global Exposure","Most Promising Engineering Institute in India","Outstanding Institute with Best Infrastructure for the Year 2026"]},{title:"Individual Leadership Awards",items:["Iconic Leadership in Higher Education 2026","Outstanding Leadership in Higher Education 2026","Outstanding Contribution in Online Education and Pedagogy 2026","Outstanding Teaching Excellence Award 2026","Excellent Digital Educator Award of the Year 2026","Excellence in Innovative Teaching & Learning Practices 2026","Outstanding Research Scholar of the Year 2026","Emerging Leader in Higher Education 2026","Entrepreneurship Award in Higher Education 2026","Women Entrepreneurship Award in Higher Education 2026","Outstanding Vice Chancellor of the Year 2026","Early Childhood Educator of the Year","Pre-School Director of the Year","Innovative Pre-School Leader","Principal of the Year","Excellence in Inclusive Education Leadership","STEM Educator of the Year","Dean of the Year","University Chancellor/Vice Chancellor of the Year","Innovative School Leader","Outstanding Higher Education Administrator","Best Higher Education Innovator","EdTech Innovator of the Year","EdTech Founder of the Year","EdTech Thought Leader Award","Best Educator in Online Learning","Outstanding Women in Business Leadership","Innovative Entrepreneur of the Year","Business Leader of the Year","Best Digital Transformation Leader","Business Growth Leader of the Year"]},{title:"EdTech Awards",items:["Leading E-Learning Platform 2026","Outstanding Tech Solution Provider for Higher Education 2026","Outstanding Tech Solution Provider for Schools 2026","Most Promising Assessment Solution Provider of the Year 2026","Outstanding Smart Class Solution Provider of the Year 2026","Leading ERP Solution Provider of the Year 2026","Leading Education Finance Company of the Year 2026","Outstanding Contribution to Education Financing in India 2026","Most Trusted Education Loan Provider of the Year 2026","Most Preferred Financial Partner for Students 2026","Excellence in Customer-Centric Education Loan Services 2026","Outstanding Digital Education Platform Provider of the Year 2026","Leading School Security Solution Provider of the Year 2026","Most Promising Video Conferencing Solution Provider of the Year 2026","Excellence in Multi-Language Content Provider of the Year 2026","Outstanding Admission Solution Provider of the Year 2026","Most Promising AR-VR Solution Provider of the Year 2026","Outstanding Innovation in AI-ML 2026","Outstanding Payment Solution Provider of the Year 2026","Leading Display Solution Provider of the Year 2026","Most Promising Hybrid Solution Provider of the Year 2026","Innovative Training Provider to Working Professionals 2026","Innovative Digital Payment Solution Provider of the Year 2026","Most Promising LMS Provider of the Year 2026","Most Immersive Learning Product of the Year","Best EdTech Company of the Year","EdTech Startup of the Year","Best EdTech Solution of the Year","Best Cyber Privacy/Security Solution in Education","Best Robotics Solution of the Year","Best Classroom Tech Solution of the Year","Best Test Prep Solution of the Year","Emerging Technology Solution","Best Learning Mobile App","Most Effective Use of EdTech Tools"]},{title:"School Education Awards",items:["Best Tech Savvy School of the Year","Best Technically Advanced School Chain of the Year","Best Standalone School of the Year","School with Best IT Infrastructure","Innovation for Curriculum Award","Educational Excellence Award","Best School in Management System of the Year","Most Innovative School of the Year","Best E-Learning Methodology School of the Year","Most Progressive School of the Year","Best School for Futuristic Education","Most Inspirational School Award"]},{title:"Preschool Education Awards",items:["Best Preschool Chain of the Year","Best Standalone Preschool of the Year","Innovation for Curriculum Award","Innovation in Preschool Infrastructure","Best Use of Technology in Preschool","Effective Implementation & Integration of ICT"]}],[d,a]=g.useState({}),c=async(i,n)=>{await navigator.clipboard.writeText(i),a(o=>({...o,[n]:!0})),setTimeout(()=>a(o=>({...o,[n]:!1})),1500)},l=(i,n)=>{const o=`*** ${i.title} ***
`+i.items.map(r=>`• ${r}`).join(`
`);c(o,`cat-${n}`)};return e.jsxs("section",{style:{padding:"50px 20px 0px 20px"},children:[e.jsx("style",{children:`
        .categories-root {
          font-family: Inter, sans-serif;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .category-card {
          background: rgba(15, 15, 15, 0.49);
          // border-radius: 18px;
          overflow: hidden;
          border: 1px solid rgba(214,189,104,0.3);
          box-shadow: 0 0 30px rgba(214,189,104,0.08);
          transition: transform .3s ease, box-shadow .3s ease;
        }

        .category-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 0 40px rgba(225,6,0,0.2);
        }

        .category-header {
          padding: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: linear-gradient(135deg,#0F0F0F 40%,#E10600);
          color: ${t.gold};
          font-weight: 700;
          font-size: 15px;
        }

        .category-body {
          padding: 18px;
          max-height: 360px;
          overflow-y: auto;
        }

        .category-item {
          display: flex;
          gap: 10px;
          margin-bottom: 12px;
          padding: 8px;
          border-radius: 10px;
          transition: background .2s ease;
        }

        .category-item:hover {
          background: rgba(214,189,104,0.08);
        }

        .dot {
          min-width: 8px;
          height: 8px;
          border-radius: 50%;
          background: ${t.gold};
          margin-top: 7px;
        }

        .item-text {
          font-size: 14px;
          color: ${t.white};
          line-height: 1.4;
        }

        .copy-btn {
          display: inline-flex;
          gap: 6px;
          align-items: center;
          padding: 8px 12px;
          // border-radius: 10px;
          border: 1px solid ${t.gold};
          background: transparent;
          color: ${t.white};
          cursor: pointer;
          font-weight: 600;
          font-size: 13px;
          transition: all .2s ease;
        }

        .copy-btn:hover {
          background: ${t.gold};
          color: ${t.black};
        }

        @media (max-width: 1100px) {
          .categories-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .categories-grid {
            grid-template-columns: 1fr;
          }
        }
      `}),e.jsxs("div",{className:"categories-root",style:{maxWidth:1300,margin:"0 auto"},children:[e.jsx("h2",{className:"title2 split-animate split-animate--stretch",style:{textAlign:"center",color:t.gold,fontSize:"2.5rem",marginBottom:"10px"},children:"Award Categories"}),e.jsx("div",{style:{width:80,height:4,background:t.gold,margin:"0 auto 50px",borderRadius:10}}),e.jsx("div",{className:"categories-grid",children:s.map((i,n)=>e.jsxs("div",{className:"category-card",children:[e.jsxs("div",{className:"category-header",children:[i.title,e.jsx("button",{onClick:()=>l(i,n),className:"copy-btn",children:d[`cat-${n}`]?"Copied":"Copy"})]}),e.jsx("div",{className:"category-body",children:i.items.map((o,r)=>e.jsxs("div",{className:"category-item",children:[e.jsx("div",{className:"dot"}),e.jsx("div",{className:"item-text",children:o})]},r))})]},n))})]})]})}export{h as default};
