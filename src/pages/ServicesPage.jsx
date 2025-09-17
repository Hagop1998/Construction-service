import { Container, Heading, Text, SimpleGrid, Image, List, ListItem, ListIcon } from '@chakra-ui/react'
import { chakra, shouldForwardProp } from "@chakra-ui/react";
import { isValidMotionProp, motion } from "framer-motion";
import { slideUpVariants } from "../components/animation";
import { Helmet } from "react-helmet-async";
import { CheckCircleIcon } from '@chakra-ui/icons';
import Demolition from "../assets/demo1.png"
import Kitchen from "../assets/demo2.png"
import Bathroom from "../assets/Bathroom.png"
import DesignAndBuild from "../assets/demo3.png"
import SiteCleanUp from "../assets/SiteCleanUp.png"
import SiteCleanUp2 from "../assets/demo4.png"
const MotionBox = chakra(motion.div, {
  shouldForwardProp: (prop) =>
    isValidMotionProp(prop) || shouldForwardProp(prop),
});

const ServicesPage = () => {
  return (
    <>
      <Helmet>
        <title>Our Services | Arms Contracting</title>
        <meta name="description" content="Explore our comprehensive range of construction and renovation services at Arms Contracting." />
      </Helmet>
      <Container maxW="container.xl" py={16}>
        <Heading as="h1" size="2xl" mb={12} color="#1A202C" textAlign="center">
          Our Services
        </Heading>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={10}>
          {allServices.map((service, index) => (
            <MotionBox
              key={index}
              p={6}
              shadow="md"
              borderWidth="1px"
              borderRadius="lg"
              transition="all 0.3s ease-in-out"
              _hover={{ 
                shadow: "lg",
                transform: "translateY(-5px)"
              }}
              initial="hidden"
              whileInView="visible"
              variants={slideUpVariants}
              viewport={{ once: true, amount: 0.2 }}
            >
              <Image
                src={service.image}
                alt={service.title}
                borderRadius="md"
                mb={4}
                height="200px"
                width="100%"
                objectFit="cover"
              />
              <Heading as="h3" size="md" mb={2}>
                {service.title}
              </Heading>
              {typeof service.description === 'string' ? (
                <Text color="gray.600">{service.description}</Text>
              ) : (
                service.description
              )}
            </MotionBox>
          ))}
        </SimpleGrid>
      </Container>
    </>
  )
}

// All services array with 6 services
const allServices = [
  {
    title: 'House & Condo Renovation',
    description: (
      <List spacing={2}>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Complete Home Makeovers – Full-scale renovations to modernize your space.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Structural Changes & Layout Adjustments – Need more space? We can reconfigure your home for better functionality.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Flooring, Painting & Finishes – High-quality materials for a polished, sophisticated look.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Custom Cabinetry & Storage Solutions – Maximize space with smart storage.</ListItem>
      </List>
    ),
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Commercial Unit Renovation',
    description: (
      <List spacing={2}>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Full Interior Remodels – Modern, sleek, and business-friendly designs.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Office & Retail Space Upgrades – Improve workflow and customer experience.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Custom Millwork & Display Units – Perfect for retail and hospitality businesses.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Lighting, Flooring & Wall Treatments – Enhancing the look and feel of your workspace.</ListItem>
      </List>
    ),
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Kitchen Renovation & Upgrades',
    description: (
      <List spacing={2}>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Custom Cabinetry & Countertops – Choose from quartz, granite, and more.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Modern Backsplashes & Fixtures – Stylish and practical designs.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Smart Storage Solutions – Maximize every inch of your kitchen.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Lighting & Flooring Upgrades – Enhance the ambiance and durability.</ListItem>
      </List>
    ),
    image: Kitchen,
  },
  {
    title: 'Bathroom Renovation & Upgrades',
    description: (
      <List spacing={2}>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Custom Vanities & Storage Solutions – Stylish and space-saving.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Shower & Bathtub Upgrades – From walk-in showers to freestanding tubs.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Tile Work & Waterproofing – Durable, high-quality materials.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Smart Lighting & Fixtures – Energy-efficient and modern designs.</ListItem>
      </List>
    ),
    image: Bathroom ,
  },
  {
    title: 'Design & Build Services',
    description: (
      <List spacing={2}>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />3D Renderings & Planning – Visualize your space before we build.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Custom Features & Layouts – Tailored to fit your unique needs.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Interior & Exterior Transformations – From concept to completion.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />High-Quality Materials & Finishes – Ensuring durability and beauty.</ListItem>
      </List>
    ),
    image: DesignAndBuild,
  },
  {
    title: 'Site Demolition',
    description: (
      <List spacing={2}>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Professional and controlled site demolition for residential and commercial properties.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Full structural teardowns and selective interior demolition available.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Safe, efficient, and code-compliant process from start to finish.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Minimized disruption, hazard management, and on-schedule project delivery.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Preparation of your site for the next phase with a focus on safety and precision.</ListItem>
      </List>
    ),
    image: Demolition,
  },
  {
    title: 'Site Clean-Up',
    description: (
      <List spacing={2}>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Thorough removal of debris, waste, and hazardous materials after demolition or construction.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Complete site clearing: we remove all unwanted materials and construction remnants.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Sweeping, disposal, and organization to leave your site ready for the next phase.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Post-demolition and general construction clean-up available.</ListItem>
        <ListItem><ListIcon as={CheckCircleIcon} color="blue.500" />Guaranteed clean, safe, and work-ready environment by Arms Contracting.</ListItem>
      </List>
    ),
    image: SiteCleanUp2,
  },
  
]

export default ServicesPage