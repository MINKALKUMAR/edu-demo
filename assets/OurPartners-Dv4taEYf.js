import{j as e}from"./index-B_4CgSBE.js";import{S as i}from"./SectionHeading-DYrPgaGN.js";const s="/assets/Fintrex-BlrceFhC.png",n="/assets/Gifting-BFqeB-vl.png",o="/assets/Educore-CvltSnX2.png",l="/assets/Dypatil-DDC1oJ0F.png",p="/assets/FretBox-vnZv6mFq.png",d="/assets/IVY-aMSB4siC.webp",g="/assets/welwitchia-BE_vKoN1.png",c="/assets/LearniX%20Logo-BJ4m7aH7.png",m="/assets/LINGAYA-BBFZ_iwB.png",x="/assets/Placecom-BE8hIAWR.png",h="/assets/D2L-CZDgzJgR.png",f="/assets/meritto-ViSp1tTb.png",u="/assets/collexo-B4fqaR8u.png",v="/assets/virohan-Dm_OI5gd.png",y="/assets/arivoo-BGs1mq46.png",b=`
  .partners-frame {
    max-width: 1280px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
  }
  .partners-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 30px 20px;
    margin-top: 30px;
    justify-items: center;
  }
  .partner-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    max-width: 220px;
  }
  .partner-heading {
    font-size: 14px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #444;
    text-align: center;
    /* Fixed height to keep all cards aligned */
    height: 44px;                  
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 4px;
    width: 100%;
    margin-bottom: 12px;
    line-height: 1.3;
  }
  .partner-card {
    width: 100%;
    height: 140px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #ffffff;
    border: 1px solid #eaeaea;
    border-radius: 16px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.04);
    transition: all 0.3s ease;
  }
  .partner-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 28px rgba(0,0,0,0.08);
    border-color: #ccc;
  }
  .partner-logo {
    max-width: 140px;
    max-height: 70px;
    object-fit: contain;
    transition: transform 0.3s ease;
  }
  .partner-card:hover .partner-logo {
    transform: scale(1.05);
  }

  /* Responsive */
  @media (max-width: 1200px) {
    .partners-grid {
      grid-template-columns: repeat(4, 1fr);
    }
  }
  @media (max-width: 992px) {
    .partners-grid {
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }
  }
  @media (max-width: 768px) {
    .partners-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }
    .partner-card {
      height: 120px;
    }
  }
  @media (max-width: 480px) {
    .partners-grid {
      grid-template-columns: 1fr;
    }
    .partner-item {
      max-width: 100%;
    }
    .partner-card {
      height: 110px;
    }
  }
`,P=()=>{const a=[{title:"Organiser",logo:s},{title:"Knowledge Partner",logo:o},{title:"Powered by Partner",logo:v},{title:"Partner",logo:c},{title:"AI Enrollment partner",logo:f},{title:"Digital Transformational Partner",logo:y},{title:"International Partner",logo:g},{title:"University Partner",logo:l},{title:"University Partner",logo:m},{title:"Strategic Partner",logo:h},{title:"Unified Fee Collection Platform Partner",logo:u},{title:"Associate Partner",logo:d},{title:"Associate Partner",logo:x},{title:"Associate Partner",logo:p},{title:"Gifting Partner",logo:n}];return e.jsxs("section",{id:"partners",style:{background:"linear-gradient(135deg, #f4eefb 0%, #ede3f7 50%, #f0eaf8 100%)",padding:"72px 4%",fontFamily:"'Segoe UI', Arial, sans-serif",boxSizing:"border-box",position:"relative",overflow:"hidden"},children:[e.jsx("style",{children:b}),e.jsx("div",{style:{position:"absolute",top:20,left:20,display:"grid",gridTemplateColumns:"repeat(8, 1fr)",gap:7,opacity:.18},children:Array.from({length:40}).map((t,r)=>e.jsx("div",{style:{width:4,height:4,borderRadius:"50%",background:"#632176"}},r))}),e.jsx("div",{style:{position:"absolute",bottom:20,right:20,display:"grid",gridTemplateColumns:"repeat(8, 1fr)",gap:7,opacity:.14},children:Array.from({length:40}).map((t,r)=>e.jsx("div",{style:{width:4,height:4,borderRadius:"50%",background:"#632176"}},r))}),e.jsxs("div",{className:"partners-frame",children:[e.jsx(i,{left:"OUR",right:"PARTNERS"}),e.jsx("div",{className:"partners-grid",children:a.map((t,r)=>e.jsxs("div",{className:"partner-item",children:[e.jsx("div",{className:"partner-heading",children:t.title}),e.jsx("div",{className:"partner-card",children:e.jsx("img",{src:t.logo||"/placeholder.svg",alt:t.title,className:"partner-logo"})})]},r))})]})]})};export{P as default};
