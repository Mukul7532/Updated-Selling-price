export default function Price({oldPrice, newPrice}) {
   let oldstyles = {
    frontWeight: "bold",
    textDecorationLine: "line-through",
    color: "#666",
    fontSize: "24px"
   };
   let newstyles = {
    fontWeight: "bold",
    fontSize: "30px",
    color: "black"
   };
   let styles = {
    backgroundColor: "#e0c367",  // Golden color
    height: "50px",
    borderRadius: "5px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "10px",
    borderBottomRightRadius: "84px",
    borderBottomLeftRadius: "84px",
   };
    return (
        <div style={styles}>
            <span style={oldstyles}>{oldPrice}</span>
            &nbsp;&nbsp;&nbsp;
            <span style={newstyles}>{newPrice}</span>
        </div>
    )
}