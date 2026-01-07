// apply method
const productInfo = {
  productDetailes: function (rating, price) {
      return this.pid + " " + this.pname + " " + rating+ " " + price ;
    }
};
const product = {
    pid : 1001,
    pname : "LG"
}
console.log(productInfo.productDetailes.apply(product, [4,30000] ));