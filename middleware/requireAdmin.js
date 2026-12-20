const requireAdmin = async(req, res, next) => {
  if (req.therapist.admin === false) {
    return res.status(401).send("Administrative Privilege Required.");
  };
  next();
};

export default requireAdmin;