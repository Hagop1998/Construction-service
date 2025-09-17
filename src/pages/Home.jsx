import { Box, Flex } from '@chakra-ui/react'
import Hero from '../components/Hero'
import Service from '../components/Services'
import Portfolio from '../components/Portfolio'
import Working from '../components/Working'
import { Helmet } from "react-helmet-async"


const Home = () => {
  return (
    <>
      <Helmet>
        <title>Home | Arms Contracting</title>
        <meta name="description" content="Welcome to Arms Contracting. We provide expert construction and renovation services for residential and commercial projects." />
        <meta name="keywords" content="construction, renovation, arms contracting, home, commercial, services" />
      </Helmet>
      <Box w="100%">
        <Flex>
          <Hero />
        </Flex>
        <Flex>
          <Service />
        </Flex>
        <Flex>
          <Portfolio/>
        </Flex>
        <Flex>
          <Working/>
        </Flex>
      </Box>
    </>
  )
}


export default Home 