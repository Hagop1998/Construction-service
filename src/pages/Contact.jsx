import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Button,
  VStack,
  useToast,
  Link,
} from '@chakra-ui/react'
import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  })
  const toast = useToast()
  const formRef = useRef()

  const handleSubmit = (e) => {
    e.preventDefault()
    emailjs.sendForm(
      'service_jvncx2v',      // Replace with your EmailJS Service ID
      'template_au08sml',     // Replace with your EmailJS Template ID
      formRef.current,
      'PdDZjNPwGentfmflT'       // Replace with your EmailJS Public Key
    )
    .then(() => {
      toast({
        title: 'Message Sent',
        description: "We'll get back to you soon!",
        status: 'success',
        duration: 5000,
        isClosable: true,
      })
      setFormData({ name: '', email: '', phone: '', message: '' })
    }, (error) => {
      toast({
        title: 'Error',
        description: "Something went wrong. Please try again.",
        status: 'error',
        duration: 5000,
        isClosable: true,
      })
    })
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <Container maxW="container.xl" py={16}>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={10}>
        {/* Contact Information */}
        <Box>
          <Heading as="h1" fontSize={{ base: "24px", md: "40px" }} mb={6}>
            Get in Touch
          </Heading>
          <Text fontSize="lg" color="gray.600" mb={8}>
            Have a project in mind? We'd love to hear from you. Send us a message
            and we'll respond as soon as possible.
          </Text>

          <VStack gap={6} align="start">
            <Box>
              <Heading as="h3" size="md" mb={2}>
                Address
              </Heading>
              <Text color="gray.600">
                Toronto, Ontario
                <br />
                Canada
              </Text>
            </Box>

            <Box>
              <Heading as="h3" size="md" mb={2}>
                Phone
              </Heading>
              <Link 
                href="tel:647-888-9989" 
                color="gray.600"
                _hover={{ 
                  color: "blue.500",
                  textDecoration: "underline" 
                }}
              >
                (647) 888-9989
              </Link>
            </Box>

            <Box>
              <Heading as="h3" size="md" mb={2}>
                Email
              </Heading>
              <Link 
                href="mailto:info@armscontracting.ca" 
                color="gray.600"
                _hover={{ 
                  color: "blue.500",
                  textDecoration: "underline" 
                }}
              >
                info@armscontracting.ca
              </Link>
            </Box>
          </VStack>
        </Box>

        {/* Contact Form */}
        <Box as="form" ref={formRef} onSubmit={handleSubmit}>
          <VStack gap={4}>
            {/* Hidden date input for emailjs */}
            <input type="hidden" name="sent_date" value={new Date().toISOString()} />
            <FormControl isRequired>
              <FormLabel>Name</FormLabel>
              <Input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full Name"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>Email</FormLabel>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
              />
            </FormControl>

            <FormControl>
              <FormLabel>Phone</FormLabel>
              <Input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(647) 888-9989"
              />
            </FormControl>

            <FormControl isRequired>
              <FormLabel>Message</FormLabel>
              <Textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                rows={6}
              />
            </FormControl>

            <Button
              type="submit"
              bg="#1A202C"
              color="white"
              size="lg"
              width="full"
              mt={4}
              _hover={{
                bg: "#2D3748",
                transform: "translateY(-2px)",
                boxShadow: "lg"
              }}
              _active={{
                bg: "#2D3748",
                transform: "translateY(0)"
              }}
              transition="all 0.2s"
            >
              Send Message
            </Button>
          </VStack>
        </Box>
      </SimpleGrid>
    </Container>
  )
}

export default Contact 