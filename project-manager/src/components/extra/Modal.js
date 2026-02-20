export default function Modal({open,children}){
  if(!open) return null;
  return(
    <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"#0008"}}>
      <div style={{background:"white",margin:"10% auto",padding:20,width:300}}>
        {children}
      </div>
    </div>
  );
}
