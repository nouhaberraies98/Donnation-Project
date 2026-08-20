import React from 'react';
import HeroImg from "../../assets/image2.png";
import { motion } from 'framer-motion';

const bgStyle = {
  backgroundImage: `url(${HeroImg})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
  height: "100vh",
  width: "100%",
  position: "relative",
};

const FadeUp = (delay) => {
  return {
    initial: {
      opacity: 0,
      y: 100,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: delay,
        ease: "easeInOut",
      },
    },
  };
};

const Hero = () => {
  const [data, setData] = React.useState({
    name: "",
    email: "",
    amount: 1,
  });

  const handleClick = (e) => {
    const name = e.target.name;
    setData((previousData) => ({
      ...previousData,
      [name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(data);
  };

  return (
    <div style={bgStyle}>
      <div className="min-h-[650px] md:min-h-[835px] bg-gradient-to-r from-black/80 to-yellow-600 pt-3 pb-10 md:pt-48">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 text-white">
            
            {/* Hero text section */}
            <div className="flex flex-col items-center text-center gap-5 lg:items-start lg:text-left lg:max-w-[450px]">
              <motion.h1
                variants={FadeUp(0.2)}
                initial="initial"
                animate="animate"
                className="text-5xl lg:text-7xl font-bold"
              >
                Join Us in Changing Lives
              </motion.h1>
              <motion.p
                variants={FadeUp(0.4)}
                initial="initial"
                animate="animate">
                   Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</motion.p>
              <div className="space-x-4">
                <motion.button className="btn-primary"
                 variants={FadeUp(0.6)}
                initial="initial"
                animate="animate"
                >Get Started</motion.button>
                <motion.button className="btn-outline"
                 variants={FadeUp(0.8)}
                initial="initial"
                animate="animate"
                >Login</motion.button>
              </div>
            </div>

            {/* Form section */}
            <motion.div
            initial={{ opacity: 0, x:100}}
            animate={{opacity: 1, x: 0}}
            transition={{ type:"spring" , stiffness:100 }}
             className="w-[90%] md:w-[400px] mx-auto p-4 bg-white dark:bg-black text-black dark:text-white rounded-2xl shadow-md">
              <h1 className="text-lg text-center font-semibold">Quick Donation Form</h1>
              <div className="flex items-center justify-center gap-8 py-4">
                <button className="button-square">$01</button>
                <button className="button-square">$05</button>
                <button className="button-square">$10</button>
                <button className="button-square">$99</button>
              </div>

              {/* Input section */}
              <div className="space-y-6">
                <input
                  type="number"
                  name="amount"
                  id="amount"
                  onChange={handleClick}
                  value={data.amount}
                  min={1}
                  max={100}
                  className="w-full border dark:border-gray-800 px-4 py-2 rounded-lg dark:bg-black"
                  placeholder="Amount"
                />
                <input
                  type="text"
                  name="name"
                  id="name"
                  onChange={handleClick}
                  value={data.name}
                  placeholder="Name"
                  className="w-full border dark:border-gray-800 px-4 py-2 rounded-lg dark:bg-black"
                />
                <input
                  type="email"
                  name="email"
                  id="email"
                  onChange={handleClick}
                  value={data.email}
                  placeholder="Email"
                  className="w-full border dark:border-gray-800 px-4 py-2 rounded-lg dark:bg-black"
                />
                <button
                  className="btn-primary w-full"
                  onClick={handleSubmit}
                >
                  Donate Now
                </button>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
