
//סכמה לפוסט

export async function checkS(req ,res ,next){
    const data = req.body
    if(!(data.fieldCode && data.location)){
        return res.status(400).send("error")}
        next()
}