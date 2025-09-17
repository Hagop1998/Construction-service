// import React from "react";
// import {
//   Flex,
//   Image,
//   Text,
//   chakra,
//   shouldForwardProp
// } from "@chakra-ui/react";
// import { isValidMotionProp, motion } from "framer-motion";
// import { slideUpVariants, zoomInVariants } from "../components/animation";
// import { allServices } from "../export";

// // Motion-enabled Chakra components
// const MotionFlex = chakra(motion.div, {
//   shouldForwardProp: (prop) =>
//     isValidMotionProp(prop) || shouldForwardProp(prop),
// });

// const Service = () => {
//   return (
//     <Flex
//       id="service"
//       align="center"
//       justify="center"
//       bg="white"
//       w="100%"
//       mt="12px"
//       flexDir="column"
//     >
//       <MotionFlex
//         initial="hidden"
//         whileInView="visible"
//         variants={slideUpVariants}
//         viewport={{ once: true }}
//       >
//         <Text color="#004AAC" fontSize="40px">
//           Special Offers
//         </Text>
//       </MotionFlex>

//       <Flex w="120px" h="6px" bg="#004AAC" mb={8}></Flex>

//       <MotionFlex
//         initial="hidden"
//         whileInView="visible"
//         variants={zoomInVariants}
//         viewport={{ once: true }}
//         flexWrap="wrap"
//         justify="center"
//         display="flex"
//         flexDirection="row"
//         align="center"
//         gap="20px"
//         mt="30px"
//       >
//         {allServices.map((item, index) => (
//           <MotionFlex
//             key={index}
//             variants={zoomInVariants}
//             whileInView="visible"
//             initial="hidden"
//             viewport={{ once: true }}
//             flexDir="row"
//             justify="center"
//             align="center"
//             gap={5}
//             p={8}
//             bg="white"
//             borderRadius="lg"
//             boxShadow="md"
//             minW={{ base: "100%", md: "320px", lg: "350px" }}
//             maxW="400px"
//             flex="1 1 300px"
//           >
//             <Image
//               src={item.icon}
//               alt="icon"
//               w="80px"
//               border="2px solid"
//               borderColor="#004AAC"
//               borderRadius="lg"
//               p={2}
//               transition="background 0.2s"
//               _hover={{ bg: "#E3F0FF" }}
//             />
//             <Flex
//               flexDir="column"
//               justify="center"
//               align="center"
//               gap="12px"
//             >
//               <Text fontSize="20px" fontWeight="bold" color="black">
//                 {item.title}
//               </Text>
//               <Text fontSize="18px" color="black">
//                 {item.about}
//               </Text>
//             </Flex>
//           </MotionFlex>
//         ))}
//       </MotionFlex>
//     </Flex>
//   );
// };

// export default Service;
