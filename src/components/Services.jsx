import { Container, Heading, Text, SimpleGrid, Image } from '@chakra-ui/react'
import { chakra, shouldForwardProp } from "@chakra-ui/react";
import { isValidMotionProp, motion } from "framer-motion";
import { slideUpVariants } from "../components/animation";
import { useNavigate } from 'react-router-dom';

const MotionBox = chakra(motion.div, {
  shouldForwardProp: (prop) =>
    isValidMotionProp(prop) || shouldForwardProp(prop),
});

const Services = () => {
  const navigate = useNavigate();

  const handleServiceClick = () => {
    navigate('/services');
  };

  return (
    <Container maxW="container.xl" py={12}>
      <Heading as="h2" fontSize={{ base: "24px", md: "40px" }} mb={12} color="#1A202C" textAlign="center">
        Our Services
      </Heading>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={10}>
        {services.map((service, index) => (
          <MotionBox
            key={index}
            p={6}
            shadow="md"
            borderWidth="1px"
            borderRadius="lg"
            transition="all 0.3s ease-in-out"
            _hover={{ 
              shadow: "lg",
              transform: "translateY(-5px)",
              cursor: "pointer"
            }}
            initial="hidden"
            whileInView="visible"
            variants={slideUpVariants}
            viewport={{ once: true, amount: 0.2 }}
            onClick={handleServiceClick}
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
            <Text color="gray.600">{service.description}</Text>
          </MotionBox>
        ))}
      </SimpleGrid>
    </Container>
  )
}

const services = [
  {
    title: 'Residential Construction',
    description: 'Custom home renovation services tailored to your needs.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Commercial Projects',
    description: 'Full-service commercial construction for businesses of all sizes.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Renovation & Remodeling',
    description: 'Transform your existing space with our expert renovation services.',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  },
  // {
  //   title: 'Renovation & Remodeling',
  //   description: 'Transform your existing space with our expert renovation services.',
  //   image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  // },
  // {
  //   title: 'Renovation & Remodeling',
  //   description: 'Transform your existing space with our expert renovation services.',
  //   image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
  // },
]

export default Services 