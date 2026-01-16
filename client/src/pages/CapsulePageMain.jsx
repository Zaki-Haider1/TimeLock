
import Nav from "../components/Nav"
import ProfileCard from "../components/ProfileCard"
import { useContext } from "react"
import AuthContext from "../context/AuthContext"
import './Pages.css'
import { Stack,Box, Heading, Center } from "@chakra-ui/react"
import { Link } from "react-router-dom"

export default function CapsulePageMain(){
    const {user} = useContext(AuthContext);

    return (
        <Box className="capsulePageMain-bg" height={'100vh'}>

       


        <Nav />
        <ProfileCard userName = {user.fullName}/>

        <Center height={'400px'}>
        <Heading >WHAT WOULD YOU LIKE TO DO</Heading>

       
        </Center>
        <Center height={'40px'}>
        <Link to = '/emailScheduler' className="button-53">Schedule Email</Link>
        <Link to = '/capsuleCreator' className="button-53">Create Capsule</Link>
        </Center>

        <Center height={'40px'} marginTop={"70px"}>
        <Link to = '/brokenCapsules' className="button-53">Broken Capsules</Link>
        </Center>

    </Box>)
}