import{r as i,j as e}from"./index-B_4CgSBE.js";import"./styles-AGdiZ3Fx.js";import{S as x}from"./SectionHeading-DYrPgaGN.js";const o={primaryPurple:"#632176",secondaryPurple:"#652980",darkPurple:"#5A1F73",deepViolet:"#2E124F",textDark:"#201C23",white:"#FFFFFF"},y=[{id:1,name:"Prof (Dr.) Manpreet Singh Manna",role:"Vice Chancellor",company:"Chandigarh University",quote:"This event was a game-changer for our industry. The sessions were insightful, the networking opportunities were invaluable, and the overall experience exceeded expectations. Highly recommended for anyone looking to stay ahead in the skill development sector.",rating:5,video:"https://player.vimeo.com/video/1136010232?autoplay=1&loop=1&muted=1&background=1"},{id:2,name:"Dr. Sarah Johnson",role:"Director of Training",company:"TechLearn Academy",quote:"Outstanding conference with exceptional speakers and valuable insights. The networking sessions opened doors for future collaborations. Looking forward to attending next year!",rating:5,video:"https://player.vimeo.com/video/1136010232?autoplay=1&loop=1&muted=1&background=1"},{id:3,name:"Mr. Rajesh Patel",role:"CEO",company:"EduInnovate Solutions",quote:"Exceptional platform for industry leaders to converge and discuss the future of education technology. The organization was flawless and content was highly relevant.",rating:5,video:"https://player.vimeo.com/video/1136010232?autoplay=1&loop=1&muted=1&background=1"}];function f({count:s=5}){return e.jsx("div",{style:{display:"flex",gap:8,justifyContent:"flex-start",flexWrap:"wrap"},children:Array.from({length:s}).map((c,l)=>e.jsx("span",{style:{color:o.primaryPurple,fontSize:24,lineHeight:1},children:"★"},l))})}function S(){const[s,c]=i.useState(0),[l,p]=i.useState(!0),[h,m]=i.useState(!1),u=i.useRef(null),d=i.useRef(null);i.useRef(null),i.useEffect(()=>{const n=new IntersectionObserver(a=>{a[0].isIntersecting&&m(!0)},{threshold:.2});return d.current&&n.observe(d.current),()=>n.disconnect()},[]);const r=i.useMemo(()=>y[s],[s]),g=()=>{const n=u.current;if(n)try{n.contentWindow?.postMessage(JSON.stringify({method:"setVolume",value:l?1:0}),"*"),p(a=>!a)}catch{p(a=>!a)}};return e.jsxs("section",{style:t.section,children:[e.jsx("style",{children:b}),e.jsxs("div",{style:t.container,children:[e.jsx(x,{left:"Industry",right:"Testimonials"}),e.jsxs("div",{style:t.hero,children:[e.jsx("div",{style:t.videoCol,children:e.jsx("div",{ref:d,style:t.videoCard,children:h?e.jsxs(e.Fragment,{children:[e.jsx("iframe",{ref:u,src:r.video,title:"Industry Testimonial Video",loading:"lazy",allow:"autoplay; fullscreen; picture-in-picture",allowFullScreen:!0,style:t.iframe}),e.jsx("button",{type:"button",onClick:g,style:t.soundBtn,"aria-label":"Toggle sound",children:l?"🔇":"🔊"})]}):e.jsx("div",{style:t.loader,children:"Loading video..."})})}),e.jsx("div",{style:t.quoteCol,children:e.jsxs("div",{style:t.quoteCard,children:[e.jsx("div",{style:t.openQuote,children:"❝"}),e.jsxs("p",{style:t.quoteText,children:["“",r.quote,"”"]}),e.jsxs("div",{style:t.quoteDivider,children:[e.jsx("span",{style:t.quoteDot}),e.jsx("span",{style:t.quoteDot}),e.jsx("span",{style:t.quoteDot}),e.jsx("span",{style:t.quoteDot}),e.jsx("span",{style:t.quoteDot})]}),e.jsx(f,{count:r.rating}),e.jsx("div",{style:t.closeQuote,children:"❞"}),e.jsxs("div",{style:t.personCard,children:[e.jsx("div",{style:t.personIcon,children:"👤"}),e.jsxs("div",{style:{minWidth:0},children:[e.jsx("div",{style:t.personName,children:r.name}),e.jsx("div",{style:t.personRole,children:r.role}),e.jsx("div",{style:t.personCompany,children:r.company})]})]})]})})]})]})]})}const b=`
  @media (max-width: 980px) {
    .testimonial-layout {
      grid-template-columns: 1fr !important;
    }
  }
  @media (max-width: 860px) {
    .testimonial-title {
      font-size: 28px !important;
    }
  }
  @media (max-width: 720px) {
    .testimonial-section {
      padding: 22px 14px 28px !important;
    }
    .testimonial-hero {
      grid-template-columns: 1fr !important;
      gap: 18px !important;
    }
    .testimonial-quote {
      padding: 18px !important;
      border-radius: 26px !important;
    }
    .testimonial-video {
      border-radius: 24px !important;
    }
    .testimonial-person {
      width: 100% !important;
      border-radius: 20px !important;
    }
    .testimonial-person-name {
      font-size: 18px !important;
    }
    .testimonial-quote-text {
      font-size: 16px !important;
      line-height: 1.8 !important;
    }
  }
`,t={section:{background:"linear-gradient(180deg, #F5F0F7 0%, #EDE6F0 100%)",padding:"20px 16px 26px",position:"relative",overflow:"hidden",fontFamily:"Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"},container:{maxWidth:1280,margin:"0 auto"},hero:{display:"grid",gridTemplateColumns:"0.42fr 0.58fr",gap:14,alignItems:"stretch"},videoCol:{minHeight:340},videoCard:{position:"relative",height:"100%",minHeight:340,borderRadius:24,overflow:"hidden",background:`linear-gradient(145deg, ${o.deepViolet}, ${o.darkPurple})`,border:`3px solid ${o.primaryPurple}`,boxShadow:"0 16px 36px rgba(46, 18, 79, 0.12)"},iframe:{width:"100%",height:"100%",border:0,display:"block"},loader:{height:"100%",minHeight:340,display:"flex",alignItems:"center",justifyContent:"center",color:o.secondaryPurple,fontSize:16,background:`radial-gradient(circle at 35% 25%, rgba(99, 33, 118, 0.16), transparent 24%), linear-gradient(145deg, ${o.deepViolet}, ${o.darkPurple})`},soundBtn:{position:"absolute",right:12,bottom:12,width:40,height:40,borderRadius:"50%",border:`2px solid ${o.secondaryPurple}`,background:"rgba(255,255,255,0.14)",color:"#fff",fontSize:16,cursor:"pointer",boxShadow:"0 8px 16px rgba(46, 18, 79, 0.14)",backdropFilter:"blur(4px)"},quoteCol:{minHeight:340},quoteCard:{position:"relative",height:"100%",minHeight:340,borderRadius:24,background:o.white,boxShadow:"0 16px 32px rgba(46, 18, 79, 0.08)",border:`1px solid ${o.primaryPurple}22`,padding:"20px 22px 18px",overflow:"hidden"},openQuote:{position:"absolute",left:16,top:4,color:o.deepViolet,fontSize:56,lineHeight:1,fontWeight:900,opacity:.95},closeQuote:{position:"absolute",right:18,bottom:8,color:o.primaryPurple,fontSize:48,lineHeight:1,fontWeight:900},quoteText:{margin:"54px auto 14px",maxWidth:700,color:o.textDark,textAlign:"center",fontSize:16,lineHeight:1.75,fontWeight:500},quoteDivider:{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:10},quoteDot:{width:8,height:8,borderRadius:"50%",background:o.primaryPurple},personCard:{display:"flex",alignItems:"center",gap:12,marginTop:14,width:"fit-content",maxWidth:"100%",padding:"12px 14px",borderRadius:999,background:`linear-gradient(180deg, ${o.white}, #F7F5F8)`,boxShadow:"0 8px 20px rgba(46, 18, 79, 0.08)",border:"1px solid rgba(46, 18, 79, 0.06)"},personIcon:{width:48,height:48,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",background:o.deepViolet,color:o.white,fontSize:22,flexShrink:0,border:`2px solid ${o.primaryPurple}`},personName:{fontSize:16,fontWeight:800,color:o.deepViolet,lineHeight:1.2},personRole:{fontSize:13,color:o.textDark,marginTop:2},personCompany:{fontSize:12,color:o.primaryPurple,marginTop:1,fontWeight:600}};export{S as default};
