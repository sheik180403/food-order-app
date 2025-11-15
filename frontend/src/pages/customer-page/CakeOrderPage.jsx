import { useEffect, useState } from "react";
import CheckoutSteps from "../../features/customer-feat/CheckoutSteps";
import CakeSizeSelector from "../../features/customer-feat/CakeSizeSelector";
import axios from "axios";
import FlavorSelector from "../../features/customer-feat/FlavorSelector";
import PreferenceSelector from "../../features/customer-feat/PreferenceSelector";
import DecorationSelector from "../../features/customer-feat/DecorationSelector";
import CakeOrderReview from "../../features/customer-feat/CakeOrderReview";

const BASE_URL = import.meta.env.VITE_BACKEND_URL;

export default function CakeOrderPage() {
  const [step, setStep] = useState(1);

  const [cakeDetail, setCakeDetails] = useState();
  const [selected, setSelected] = useState({
    size: "",
    flavor: "",
    decoration: "",
    preference: "",
  });

  const [address, setAddress] = useState({});
  const [customer, setCustomer] = useState({});

  const [priceList, setPriceList] = useState([0, 0, 0]);
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const total = priceList.reduce((sum, num) => sum + num, 0);
    setTotalPrice(total);
  }, [priceList]);

  const onselectSizes = (size, price) => {
    setSelected((prev) => ({
      ...prev,
      size: size,
    }));

    if (price != undefined) {
      setPriceList((prev) => {
        const newArr = [...prev];
        newArr[0] = price;
        return newArr;
      });
    }

    if (step < 5) {
      setStep(step + 1);
    }
  };

  const userFormSubmit = async (customer, address) => {
    setCustomer(customer);
    setAddress(address);
    await placeOrder(customer, address);
  };

  //   console.log(customer, address);

  const onselectFlavors = (flavor, price) => {
    setSelected((prev) => ({
      ...prev,
      flavor: flavor,
    }));

    if (price != undefined) {
      setPriceList((prev) => {
        const newArr = [...prev];
        newArr[1] = price;
        return newArr;
      });
    }

    if (step < 5) {
      setStep(step + 1);
    }
  };

  const onselectDecoration = (decoration, price) => {
    setSelected((prev) => ({
      ...prev,
      decoration: decoration,
    }));

    if (price != undefined) {
      setTotalPrice((prev) => prev + price);
      setPriceList((prev) => {
        const newArr = [...prev];
        newArr[3] = price;
        return newArr;
      });
    }

    if (step < 5) {
      setStep(step + 1);
    }
  };

  const placeOrder = async (customer, address) => {
    const formdata = new FormData();

    const item = {
      ...selected,
      totalPrice,
    };
    const shippingAddress = address;

    // console.log(item, shippingAddress);

    formdata.append("item", JSON.stringify(item));
    formdata.append("shippingAddress", JSON.stringify(shippingAddress));
    formdata.append("customer", JSON.stringify(customer));

    try {
      const res = await axios.post(`${BASE_URL}orders/addOrder`, formdata);
      console.log(res.data);

      window.location.href = res.data.url;
    } catch (error) {
      console.log(error.response.data);
    }
  };

  //   console.log(priceList);
  const onselectPreference = (preference, price) => {
    setSelected((prev) => ({
      ...prev,
      preference: preference,
    }));

    if (price != undefined) {
      setPriceList((prev) => {
        const newArr = [...prev];
        newArr[2] = price;
        return newArr;
      });
    }

    if (step < 5) {
      setStep(step + 1);
    }
  };

  //   console.log(totalPrice);

  const back = () => {
    if (step != 1) {
      setStep((prev) => prev - 1);
    }
  };

  // console.log(BASE_URL);
  const fetchCakeDetails = async () => {
    try {
      const res = await axios.get(`${BASE_URL}customize/getCustomize`);
      setCakeDetails(res.data.customizes[0]);
    } catch (error) {}
  };
  useEffect(() => {
    fetchCakeDetails();
  }, []);
  return (
    <>
      <div className="hidden md:block">
        <CheckoutSteps currentStep={step} />
      </div>

      {step === 1 && (
        <CakeSizeSelector
          cakeSizes={cakeDetail?.sizes}
          cakeSelected={selected.size}
          onContinue={onselectSizes}
        />
      )}

      {step === 2 && (
        <FlavorSelector
          flavors={cakeDetail?.flavors}
          flavorSelect={selected.flavor}
          onContinue={onselectFlavors}
          onBack={back}
        />
      )}

      {step === 3 && (
        <PreferenceSelector
          preferences={cakeDetail?.preferences}
          selectedPreference={selected?.preference}
          onContinue={onselectPreference}
          onBack={back}
        />
      )}

      {step === 4 && (
        <DecorationSelector
          decorations={cakeDetail?.decorations}
          selectedDecoration={selected.decoration}
          onContinue={onselectDecoration}
          onBack={back}
        />
      )}

      {step === 5 && (
        <CakeOrderReview
          cakeDetail={selected}
          totalPrice={totalPrice}
          price={priceList}
          formSubmit={userFormSubmit}
          onBack={back}
        />
      )}
    </>
  );
}
