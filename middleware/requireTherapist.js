const requireTherapist = async(req, res, next) => {
    if (!req.therapist || !req.therapist.id) return res.status(401).send("Unauthorized Access.");
    next();
};
  
export default requireTherapist;