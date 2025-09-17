import { Box, Container, Heading, Text, SimpleGrid, Icon, VStack, chakra } from '@chakra-ui/react'
import { FaHome, FaBuilding, FaTools, FaHardHat } from 'react-icons/fa'
import { isValidMotionProp, motion } from 'framer-motion'
import { slideUpVariants } from "../components/animation";

const MotionBox = chakra(motion.div, {
  shouldForwardProp: (prop) =>
    isValidMotionProp(prop) || typeof prop === 'string',
});

const Working = () => {
  return (
    <Container maxW="container.xl" py={16}>
      <MotionBox
         initial="hidden"
         whileInView="visible"
         variants={slideUpVariants}
         textAlign="center"
         mb={4}
      >
        <Heading as="h1" textTransform={"uppercase"} fontSize={{ base: "24px", md: "40px" }} color="#1A202C">
          The Arms Process
        </Heading>
      </MotionBox>

      <MotionBox
          w="120px"
          h="6px"
          bg="#1A202C"
          initial="hidden"
          whileInView="visible"
          variants={slideUpVariants}
          mx="auto"
          mb={12}
      />

      <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={8}>
        {services.map((service, idx) => (
          <MotionBox
            key={idx}
            p={6}
            shadow="md"
            borderWidth="1px"
            borderRadius="lg"
            initial="hidden"
            whileInView="visible"
            variants={slideUpVariants}
          >
            <VStack gap={4} align="center" textAlign="center">
              <Icon as={service.icon} w={10} h={10} color="blue.500" />
              <Heading as="h3" size="md">
                {service.title}
              </Heading>
              <Text color="gray.600">{service.description}</Text>
            </VStack>
          </MotionBox>
        ))}
      </SimpleGrid>
    </Container>
  )
}

const services = [
  {
    title: 'Planning',
    description: 'At Arms Contracting, every successful project begins with a solid plan. We take the time to understand your goals, budget, and timeline, ensuring nothing is overlooked. From site assessments to permits and scheduling, our team creates a clear roadmap tailored to your vision. With open communication and attention to detail, we lay the foundation for a smooth construction process from day one.',
    icon: FaHome,
  },
  {
    title: 'Design',
    description: 'Our design phase turns your ideas into reality. Whether you have a full vision or just a concept, our experienced designers work with you to create functional, beautiful spaces. We combine creativity with practicality, ensuring every design is not only visually appealing but also structurally sound and within budget. From layout to material selection, we make sure every detail reflects your style and needs.',
    icon: FaBuilding,
  },
  {
    title: 'Building',
    description: 'This is where the vision comes to life. Our skilled tradespeople and project managers bring experience, craftsmanship, and professionalism to every build. We focus on quality construction, safety, and efficiency—using only trusted materials and proven techniques. With consistent updates and site supervision, we ensure your project progresses on time and to the highest standards.',
    icon: FaTools,
  },
  {
    title: 'Finish',
    description: 'The final touches make all the difference. In the finishing phase, we refine every detail—paint, trim, fixtures, and final inspections—making sure everything meets our standards and exceeds your expectations. We don’t just build; we deliver polished, move-in ready results that you’ll be proud of. Your satisfaction is our priority, and we don’t consider the job done until it’s perfect.',
    icon: FaHardHat,
  },
]

export default Working
