const Listing = require("../models/listing");
const Review = require("../models/review");


module.exports.createReview = async(req,res) => {
    let listing = await Listing.findById(req.params.id);
    const {rating , comment } = req.body.review;
    const review = new Review({
       rating,
       comment,
       author : req.user._id});
     await review.save();
    listing.reviews.push(review);

  
    await listing.save();
    req.flash("success","New Review Created");
    // console.log("new review saved");
    // res.send("new review saved");
   if (req.body.review && req.body.review.rating) {
  req.body.review.rating = Number(req.body.review.rating);
}

    res.redirect(`/listings/${listing._id}`);
};


module.exports.destroyReview = async(req,res)=>{
        let{id,reviewId} = req.params;

        await Listing.findByIdAndUpdate(id,{$pull:{reviews: reviewId}});
        await Review.findByIdAndDelete(reviewId);
        req.flash("success","Review Deleted");
        res.redirect(`/listings/${id}`);
    };