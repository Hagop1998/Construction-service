import { Box, Container, Heading, Text, VStack, Divider, List, ListItem, ListIcon, SimpleGrid, Accordion, AccordionItem, AccordionButton, AccordionPanel, AccordionIcon, chakra, shouldForwardProp, Icon } from '@chakra-ui/react'
import { CheckCircleIcon, StarIcon, InfoIcon, InfoOutlineIcon, SettingsIcon, HamburgerIcon, Icon as ChakraIcon } from '@chakra-ui/icons'
import { FaHome, FaBuilding, FaBath, FaPencilRuler } from 'react-icons/fa'
import React from 'react'
import { isValidMotionProp, motion } from 'framer-motion'
import { slideUpVariants } from "../components/animation"

// Motion-enabled Chakra components
const MotionBox = chakra(motion.div, {
  shouldForwardProp: (prop) =>
    isValidMotionProp(prop) || typeof prop === 'string',
})
const MotionText = chakra(motion.p, {
  shouldForwardProp: (prop) =>
    isValidMotionProp(prop) || typeof prop === 'string',
})
const MotionHeading = chakra(motion.h2, {
  shouldForwardProp: (prop) =>
    isValidMotionProp(prop) || typeof prop === 'string',
})

// Update the AnimatedAccordionPanel component
const AnimatedAccordionPanel = chakra(AccordionPanel, {
  baseStyle: {
    transition: 'all 0.5s ease-in-out',
    overflow: 'hidden',
  },
});

const aboutSections = [
  {
    title: 'About Us – Arms Contracting',
    icon: InfoIcon,
    content: (
      <>
        <MotionText variants={slideUpVariants} mb={4}>
          At Arms Contracting, we bring expertise, precision, and craftsmanship to every project. With years of experience in residential and commercial renovations, we are committed to delivering high-quality results that enhance the value and functionality of your space.
        </MotionText>
        <MotionText variants={slideUpVariants} mb={4}>
          From home renovations to commercial unit upgrades, we take pride in transforming properties with innovative designs and modern construction techniques. Our team of skilled professionals works closely with you from concept to completion, ensuring a smooth, stress-free experience.
        </MotionText>
        <MotionText variants={slideUpVariants} mb={4}>
          We also work with reliable, licensed, and insured plumbers, electricians, and other specialized trades to ensure every aspect of your project meets the highest standards. Whether it's electrical upgrades, plumbing installations, or any work outside our scope, we collaborate with trusted experts to provide a seamless renovation experience.
        </MotionText>
      </>
    ),
  },
  {
    title: 'Why Choose Arms Contracting?',
    icon: StarIcon,
    content: (
      <MotionBox variants={slideUpVariants}>
        <List spacing={3} mb={4}>
          <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Quality Workmanship – We never compromise on quality. Our team ensures top-notch craftsmanship in every project.</ListItem>
          <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Transparent Process – Clear communication, detailed planning, and honest pricing. No surprises.</ListItem>
          <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Full-Service Team – From design and demolition to final finishes, we handle it all.</ListItem>
          <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Trusted Network of Trades – Licensed and insured professionals for plumbing, electrical, and more.</ListItem>
          <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Customer Satisfaction – Your vision is our priority. We don't just renovate; we create spaces you'll love.</ListItem>
        </List>
      </MotionBox>
    ),
  },
]


const faqs = [
  {
    q: 'How do I get a quote for my renovation project?',
    a: "Simply give us a call or fill out our online contact form! We'll schedule a consultation to discuss your project and provide a free, no-obligation quote."
  },
  {
    q: 'How long does a typical renovation take?',
    a: "It depends on the scope of the project. Small upgrades (like a bathroom or kitchen refresh) can take a few weeks, while full home or commercial renovations may take a few months. We provide a detailed timeline before starting any work."
  },
  {
    q: 'Do I need permits for my renovation?',
    a: "It depends on the project. Structural changes, major electrical or plumbing work, and basement suites often require permits. We handle the permit application process for you to ensure everything is up to code."
  },
  {
    q: 'Are you licensed and insured?',
    a: "Yes! Arms Contracting is fully licensed, insured, and compliant with Ontario's building codes to ensure your project is in safe hands."
  },
  {
    q: 'Do you offer financing options?',
    a: "We don't provide direct financing, but we can recommend trusted partners who offer home renovation loans and financing plans."
  },
]

const About = () => {
  return (
    <Container maxW="container.xl" py={10}>
      <VStack spacing={10} align="stretch">
        {/* About & Why Choose Us */}
        {aboutSections.map((section, idx) => (
          <MotionBox
            key={idx}
            initial="hidden"
            whileInView="visible"
            variants={slideUpVariants}
            viewport={{ once: true, amount: 0.2 }}
          >
            <MotionHeading variants={slideUpVariants} fontSize={{ base: "22px", md: "30px" }} whiteSpace={"nowrap"} fontWeight="bold" mb={4} display="flex" alignItems="center" gap={2}>
              <Icon as={section.icon} color="blue.500" /> {section.title}
            </MotionHeading>
            {section.content}
            {idx === 0 && <Divider my={6} />}
          </MotionBox>
        ))}

        {/* FAQ with improved animation */}
        <MotionBox
          initial="hidden"
          whileInView="visible"
          variants={slideUpVariants}
          viewport={{ once: true, amount: 0.1 }}
        >
          <MotionHeading variants={slideUpVariants} fontSize={{ base: "22px", md: "30px" }} fontWeight="bold" mb={6} textAlign="start" display="flex" alignItems="center" gap={2}>
            <Icon as={InfoOutlineIcon} color="blue.500" /> Frequently Asked Questions (FAQs)
          </MotionHeading>
          <Accordion allowToggle>
            {faqs.map((faq, idx) => (
              <AccordionItem 
                key={idx}
                border="1px"
                borderColor="gray.200"
                borderRadius="md"
                mb={2}
                _hover={{ borderColor: "blue.500" }}
                _expanded={{
                  border: "none",
                  boxShadow: "md",
                  bg: "gray.50"
                }}
                transition="all 0.3s ease-in-out"
              >
                <MotionBox 
                  initial="hidden" 
                  whileInView="visible" 
                  variants={slideUpVariants} 
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <AccordionButton
                    py={4}
                    _hover={{ bg: "gray.50" }}
                    _expanded={{
                      bg: "gray.50",
                      borderBottomRadius: "md"
                    }}
                    transition="all 0.3s ease-in-out"
                  >
                    <Box flex="1" textAlign="left" fontWeight="bold">
                      {faq.q}
                    </Box>
                    <AccordionIcon 
                      transition="transform 0.5s ease-in-out"
                      _groupExpanded={{ transform: "rotate(180deg)" }}
                    />
                  </AccordionButton>
                  <AnimatedAccordionPanel 
                    pb={4}
                    px={4}
                    sx={{
                      '&[data-state="open"]': {
                        animation: 'slideDown 0.5s ease-in-out',
                        maxHeight: '500px',
                        opacity: 1,
                      },
                      '&[data-state="closed"]': {
                        animation: 'slideUp 0.5s ease-in-out',
                        maxHeight: '0',
                        opacity: 0,
                      },
                    }}
                  >
                    <Box
                      transition="all 0.5s ease-in-out"
                      transform="translateY(0)"
                      opacity={1}
                    >
                      {faq.a}
                    </Box>
                  </AnimatedAccordionPanel>
                </MotionBox>
              </AccordionItem>
            ))}
          </Accordion>
        </MotionBox>
      </VStack>
    </Container>
  )
}

// Update the keyframes
const globalStyles = `
  @keyframes slideDown {
    0% {
      max-height: 0;
      opacity: 0;
      transform: translateY(-10px);
    }
    100% {
      max-height: 500px;
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideUp {
    0% {
      max-height: 500px;
      opacity: 1;
      transform: translateY(0);
    }
    100% {
      max-height: 0;
      opacity: 0;
      transform: translateY(-10px);
    }
  }
`;

export default About