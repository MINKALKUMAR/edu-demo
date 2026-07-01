import{j as e}from"./index-B_4CgSBE.js";function s(){const t={black:"#0F0F0F",gold:"#D6BD68",red:"#E10600",white:"#F8F8F8"},n=[{title:"Individual",total:11800},{title:"Educational Institutions",total:17700},{title:"EdTech Companies",total:3e4},{title:"International Schools & Colleges",total:450,currency:"USD"}],o=r=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(r);return e.jsxs("section",{style:i.wrapper(t),children:[e.jsxs("div",{style:i.container,children:[e.jsx("h2",{className:"title2 split-animate split-animate--stretch",style:{color:t.white,textAlign:"center"},children:"Nomination Fee Structure"}),e.jsx("div",{style:{width:"80px",height:"3px",background:t.gold,margin:"15px auto 40px"}}),e.jsx("div",{className:"fee-grid",children:n.map((r,a)=>e.jsxs("div",{style:i.card(t),className:`fee-card ${a===3?"center-card":""}`,children:[e.jsx("h3",{style:i.title(t),children:r.title}),e.jsx("h2",{style:i.price(t),children:r.currency==="USD"?`$${r.total}`:o(r.total)}),e.jsx("p",{style:i.subText(t),children:"(Including GST)"})]},a))})]}),e.jsx("style",{children:`
        .fee-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .center-card {
          grid-column: 2 / 3;
        }

        @media (max-width: 992px) {
          .fee-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .center-card {
            grid-column: auto;
          }
        }

        @media (max-width: 600px) {
          .fee-grid {
            grid-template-columns: 1fr;
          }

          .center-card {
            grid-column: auto;
          }
        }

        .fee-card:hover {
          transform: translateY(-8px);
          transition: 0.3s ease;
          box-shadow: 0 20px 50px rgba(214,189,104,0.25);
          border: 1px solid #D6BD68;
        }
      `})]})}const i={wrapper:t=>({padding:"50px 20px 50px 20px"}),container:{maxWidth:"1200px",margin:"0 auto"},card:t=>({background:"#15151573",padding:"45px 25px",textAlign:"center",boxShadow:"0 10px 30px rgba(0,0,0,0.4)",transition:"0.3s ease",border:"2px solid #D6BD68"}),title:t=>({fontSize:"26px",fontWeight:"700",color:t.gold,marginBottom:"20px",letterSpacing:"1px",textTransform:"uppercase"}),price:t=>({fontSize:"34px",fontWeight:"800",color:"white",marginBottom:"10px"}),subText:t=>({fontSize:"14px",color:t.white,opacity:.7,letterSpacing:"0.5px"})};export{s as default};
