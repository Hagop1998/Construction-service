import { Box, chakra, Container, Heading, shouldForwardProp, SimpleGrid, Flex, VStack, Image, Text, useDisclosure, Modal, ModalOverlay, ModalContent, ModalBody, ModalCloseButton, Drawer, DrawerOverlay, DrawerContent, DrawerCloseButton, DrawerBody, useBreakpointValue } from '@chakra-ui/react'
import { FaHome, FaBuilding, FaTools, FaHardHat, FaTruck, FaClipboardCheck } from 'react-icons/fa'
import { isValidMotionProp, motion } from "framer-motion";
import { slideUpVariants, zoomInVariants } from "../components/animation";
import project1 from "../assets/project1.JPG";
import project2 from "../assets/project2.JPG";
import project3 from "../assets/project3.JPG";
import project4 from "../assets/project4.JPG";
import project5 from "../assets/project5.JPG";
import project6 from "../assets/project6.JPG";
import project7 from "../assets/project7.JPG";
import project8 from "../assets/project8.JPG";
import project12 from "../assets/project12.png";
import project13 from "../assets/project13.png";
import project14 from "../assets/project14.png";
import project15 from "../assets/project15.jpeg";
import project16 from "../assets/project16.jpeg";
import project17 from "../assets/project17.jpeg";


import React, { useState } from 'react';


const projects = [
  { src: project1, title: "Project 1" },
  { src: project2, title: "Project 2" },
  { src: project3, title: "Project 3" },
  { src: project4, title: "Project 4" },
  { src: project5, title: "Project 5" },
  { src: project6, title: "Project 6" },
  { src: project7, title: "Project 7" },
  { src: project8, title: "Project 8" },
  { src: project12, title: "Project 12" },
  { src: project13, title: "Project 13" },
  { src: project14, title: "Project 14" },
  { src: project15, title: "Project 15" },
  { src: project16, title: "Project 16" },
  { src: project17, title: "Project 17" },

];

const MotionBox = chakra(motion.div, {
  shouldForwardProp: (prop) =>
    isValidMotionProp(prop) || typeof prop === 'string',
});
const MotionText = chakra(motion.p, {
  shouldForwardProp: (prop) =>
    isValidMotionProp(prop) || typeof prop === 'string',
});

const Portfolio = () => {
  // Modal state
  const { isOpen, onOpen, onClose } = useDisclosure();
  // State to keep track of the image to show in the modal
  const [selectedImage, setSelectedImage] = useState(null);

  const isMobile = useBreakpointValue({ base: true, md: false });

  // Function to open modal with the clicked image
  const handleImageClick = (imageSrc) => {
    setSelectedImage(imageSrc);
    onOpen();
  };

  return (
    <Box id='projeects' bg="#1A202C" w="100%" mx="auto" px={4}>
      <MotionBox 
        initial="hidden"
        whileInView="visible"
        variants={slideUpVariants}
        w={{ base: '90%', lg: '80%' }}
        m="auto"
        py="60px"
        display="flex"
        flexDirection="column"
        justifyContent="space-between"
        alignItems="center"
        gap="20px"
      >
        <MotionText fontSize="32px" textAlign="center" color="white">
          Projects 
        </MotionText>
        <MotionText fontSize={{ base: "24px", md: "40px" }} fontWeight="bold" textAlign="center" color="white">
          Our Best Projects 
        </MotionText>
        <MotionBox
          w="120px"
          h="6px"
          bg="white"
          initial="hidden"
          whileInView="visible"
          variants={slideUpVariants}
        />
      </MotionBox>
      <SimpleGrid columns={{ base: 1, sm: 2, md: 3, lg: 5 }} pb="20px" spacing={4}>
        {projects.map((project, idx) => (
          <MotionBox
            key={idx}
            boxShadow="md"
            borderRadius="lg"
            overflow="hidden"
            bg="white"
            initial="hidden"
            whileInView="visible"
            variants={slideUpVariants}
            viewport={{ once: true, amount: 0.2 }}
            position="relative"
            cursor="pointer"
            _hover={{
              boxShadow: "xl",
              "& img": {
                 transform: "scale(1.05)",
              },
            }}
            onClick={() => handleImageClick(project.src)}
          >
            <Image
              src={project.src}
              alt={project.title}
              w="100%"
              h="220px"
              objectFit="cover"
              transition="transform 0.3s ease-in-out"
            />
          </MotionBox>
        ))}
      </SimpleGrid>

      {isMobile ? (
        <Drawer isOpen={isOpen} placement="bottom" onClose={onClose} size="full">
          <DrawerOverlay />
          <DrawerContent bg="whiteAlpha.700" color="black" borderRadius="lg">
            <DrawerCloseButton border="none" _focus={{ boxShadow: "none", border: "none", outline: "none" }} />
            <DrawerBody p={0} display="flex" justifyContent="center" alignItems="center">
              {selectedImage && (
                <Image
                  src={selectedImage}
                  alt="Full size project image"
                  w="100%"
                  h="auto"
                  objectFit="contain"
                  borderRadius="lg"
                />
              )}
            </DrawerBody>
          </DrawerContent>
        </Drawer>
      ) : (
        <Modal isOpen={isOpen} onClose={onClose} size="4xl">
          <ModalOverlay />
          <ModalContent bg="whiteAlpha.700" color="black" borderRadius="lg">
            <ModalCloseButton border="none" _focus={{ boxShadow: "none", border: "none", outline: "none" }} />
            <ModalBody p={0}>
              {selectedImage && (
                <Image
                  src={selectedImage}
                  alt="Full size project image"
                  w="100%"
                  h="auto"
                  objectFit="contain"
                  borderRadius="lg"
                />
              )}
            </ModalBody>
          </ModalContent>
        </Modal>
      )}
    </Box>
  );
};

export default Portfolio 