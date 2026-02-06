import React from "react"
import ProfileSection from '../components/ProfileSection'
import CreatePost from '../components/CreatePost'
import Feed from '../components/Feed'
const HomePage = () => {
    return(
        <div className="flex gap-10 justify-center items-start min-h-screen p-10">
            {/*left side -> profile section */}
            <div className="mt-10">
                <ProfileSection />
            </div>
            <div className="mt-10">
                <CreatePost />
                <Feed />
            </div>
        </div>
    )
}
export default HomePage;