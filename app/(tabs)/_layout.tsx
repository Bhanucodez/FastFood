import {View, Text} from 'react-native'
import React from 'react'
import { Slot, Redirect } from 'expo-router'

export default function _Layout() {
    const isAuthenticated = false; // Replace with your authentication logic

    if(!isAuthenticated) return <Redirect href={"/sign-in"} />

    return <Slot />
}
