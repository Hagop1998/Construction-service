import React from "react";
import { Box, Flex, Text, Link, VStack, chakra, Icon } from "@chakra-ui/react";
import { isValidMotionProp, motion } from "framer-motion";
import { slideUpVariants } from "../components/animation";
import { FaInstagram, FaEnvelope, FaPhone, FaTools, FaInfoCircle, FaFileInvoiceDollar, FaEnvelopeOpenText } from 'react-icons/fa';
import { Link as RouterLink } from "react-router-dom";


const MotionBox = chakra(motion.div, {
  shouldForwardProp: (prop) =>
    isValidMotionProp(prop) || typeof prop === "string",
});

const Footer = () => {
  return (
    <Box bg="#1A202C" color="white" py={10} mt={20}>
      <MotionBox
        variants={slideUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        maxW="container.xl"
        mx="auto"
        px={6}
      >
        <Flex
          direction={{ base: "column", md: "row" }}
          justify="space-between"
          align="flex-start"
          gap={10}
        >
          <VStack align="flex-start" spacing={3}>
            <Text fontSize="xl" fontWeight="bold" color="#E3F0FF">
              Arms Contracting
            </Text>
            <Text fontSize="sm" color="gray.300">
              Leading the way in residential and commercial construction.
            </Text>
          </VStack>

          <VStack align="flex-start" spacing={2}>
            <Text fontSize="lg" fontWeight="semibold">
              Quick Links
            </Text>
            <Link 
              as={RouterLink}
              to="/services" 
              _hover={{ textDecoration: "underline", color: "blue.300" }}
              display="flex"
              alignItems="center"
              gap={2}
            >
              <Icon as={FaTools} /> Our Services
            </Link>
            <Link 
              as={RouterLink}
              to="/about" 
              _hover={{ textDecoration: "underline", color: "blue.300" }}
              display="flex"
              alignItems="center"
              gap={2}
            >
              <Icon as={FaInfoCircle} /> About Us
            </Link>
            <Link 
              as={RouterLink}
              to="/contact" 
              _hover={{ textDecoration: "underline", color: "blue.300" }}
              display="flex"
              alignItems="center"
              gap={2}
            >
              <Icon as={FaEnvelopeOpenText} /> Contact Us
            </Link>
          </VStack>

          <VStack align="flex-start" spacing={2}>
            <Text fontSize="lg" fontWeight="semibold">
              Contact
            </Text>
            <Link 
              href="mailto:info@armscontracting.ca" 
              _hover={{ textDecoration: "underline", color: "blue.300" }}
              display="flex"
              alignItems="center"
              gap={2}
            >
              <Icon as={FaEnvelope} /> info@armscontracting.ca
            </Link>
            <Link 
              href="tel:647-888-9989" 
              _hover={{ textDecoration: "underline", color: "blue.300" }}
              display="flex"
              alignItems="center"
              gap={2}
            >
              <Icon as={FaPhone} /> (647) 888-9989
            </Link>
            <Link 
              href="https://instagram.com/armscontracting" 
              target="_blank"
              rel="noopener noreferrer"
              display="flex"
              alignItems="center"
              gap={2}
              _hover={{ textDecoration: "underline", color: "blue.300" }}
            >
              <FaInstagram /> armscontracting
            </Link>
          </VStack>
        </Flex>

        <Box textAlign="center" pt={10} mt={10} borderTop="1px solid #444">
          <Text fontSize="sm" color="gray.400">
            &copy; {new Date().getFullYear()} Arms Contracting. All rights reserved.
          </Text>
        </Box>
      </MotionBox>
    </Box>
  );
};

export default Footer;
