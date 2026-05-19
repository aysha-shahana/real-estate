import React from "react";
import quicksell from "../../assets/QuickpropertyForm.module.css";
import buyimage from '../../assets/Imges/buybanner.jpg'
import bigimage from '../../assets/Imges/bgimage.jpg'
import sell from '../../assets/Mainhead.module.css'
import sellimg from '../../assets/Imges/sellbannertwo.jpg'

function QuickPropertyForm() {
  return (
    <>
     <section className={sell.rSection}>
      <div className="container">
        <div className="row align-items-center">

          {/* LEFT SIDE */}
          <div className="col-md-7">
            <h1 className={sell.htitle}>
              Trusted Solutions for Selling Your Property
            </h1>

           <div className={`${quicksell.sellBox} mt-4 p-3`}>
              <div className="row g-2 align-items-center">
                <div className="col-md-3">
                    <a href="#sellform"><button className={quicksell['sell-rent']} >Sell or Rent Your Property</button></a>
                </div>
              </div>
            </div>
          </div>


          {/* RIGHT IMAGE */}
          <div className="col-md-5 text-center">
            <img src={sellimg} alt="illustration" className={sell.rightImage} />
          </div>
        </div>
      </div>
    </section>

    <div className={quicksell.container} id="sellform">
      <div className={quicksell['form-card']} style={{ backgroundColor: "#f0f2f5" }}>
        <h2>Quick Property Post</h2>
        <p>Please fill the below form. Our expert will contact you soon</p>

        {/* Property Type */}
        <div className={quicksell['form-group']}>
          <label>Property Type </label>
          <div className={quicksell['button-group']}>
            <button className={quicksell.active}>Residential Apartment</button>
            <button>Residential House/Villa</button>
            <button>Residential Land</button>
            <button>Residential Other</button>
            <button>Commercial Shop</button>
            <button>Commercial Office</button>
            <button>Commercial Land</button>
            <button>Commercial Building</button>
            <button>Commercial Other</button>
            <button>Industrial Building</button>
            <button>Industrial Land</button>
            <button>Agricultural Land</button>
          </div>
        </div>

        {/* Transaction Type */}
        <div className={quicksell['form-group']}>
          <label>Transaction Type *</label>
          {/* Combined classes using a template literal */}
          <div className={`${quicksell['button-group']} ${quicksell.small}`}>
            <button className={quicksell.active}>Sale</button>
            <button>Rent</button>
          </div>
        </div>

        {/* Full Name */}
        <div className={quicksell['form-group']}>
          <label>Full Name *</label>
          <input type="text" />
        </div>

        {/* Contact Number */}
        <div className={quicksell['form-group']}>
          <label>Contact Number *</label>
          <input type="text" />
        </div>

        {/* Email */}
        <div className={quicksell['form-group']}>
          <label>Email *</label>
          <input type="email" />
        </div>

        {/* Image */}
        <div className={quicksell['form-group']}>
          <label>Property Image *</label>
          <input type="file" accept="image/*"  />
        </div>

        {/* Description */}
        <div className={quicksell['form-group']}>
          <label>Description *</label>
          <textarea rows="6"></textarea>
        </div>

        {/* Captcha */}
        <div className={`${quicksell['form-group']} ${quicksell['captcha-group']}`}>
          <label>Type the characters as in the picture *</label>

          <div className={quicksell['captcha-box']}>
            <input type="text" />
            <div className={quicksell['captcha-image']}>FN93</div>
            <a href="/">Refresh</a>
          </div>
        </div>

        {/* Buttons */}
        <div className={quicksell['action-buttons']}>
          <button className={quicksell['cancel-btn']}>Cancel</button>
          <button className={quicksell['submit-btn']}>Submit</button>
        </div>
      </div>
    </div>
    </>
  );
};


export default QuickPropertyForm;
