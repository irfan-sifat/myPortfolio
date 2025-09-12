<script setup>
import {ref, onMounted} from 'vue'
import staticWebsite from '@/assets/images/staticWebsite.png'
import webApplication from '@/assets/images/webApplication.png'
import wordPress from '@/assets/images/wordpress.png'
import patImage2 from "@/assets/images/pat-2.png";

var serviceList = ref();

onMounted(() => {
    serviceList.value = [
        {
            name: 'Website Development',
            img: staticWebsite,
            desc: 'Any type of static website development'
        },
        {
            name: 'Full-Stack Web Application',
            img: webApplication,
            desc: 'Customized web application with database'
        },
        {
            name: 'WordPress Site',
            img: wordPress,
            desc: 'WordPress site development and customization'
        },
        {
            name: 'Draw.io',
            img: wordPress,
            desc: 'ERD and flowchart creation using Draw.io'
        },
        {
            name: 'Figma Design',
            img: wordPress,
            desc: 'Basic UI/UX design & prototyping using Figma'
        },
        {
            name: 'Canva Tool',
            img: wordPress,
            desc: 'Graphic design & social media post using Canva'
        },
    ];
});


</script>
<template>
    <div class="bg-[#FBF9F7] py-20">
        <center>
            <h1 class="text-2xl md:text-5xl font-semibold tracking-widest uppercase">What I Do</h1>
            <p class="font-semibold mt-5 tracking-widest"><span class="text-teal-700">My</span> <span
                    class="pacifico">Services</span></p>
        </center>
        <div class="mt-5 mx-1 md:mx-5 bg-gray-200 p-5 rounded-full">
            <ol class="flex items-center w-full text-sm font-medium text-center text-gray-600 sm:text-base">
                <li
                    class="flex md:w-full items-center sm:after:content-[''] after:w-full after:h-1 after:border-b after:border-gray-800 after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10">
                    Requirement
                </li>
                <li
                    class="flex md:w-full items-center sm:after:content-[''] after:w-full after:h-1 after:border-b after:border-gray-800 after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10">
                    <span
                        class="flex items-center after:content-['/'] sm:after:hidden after:mx-2 after:text-gray-800"></span>
                    Development
                </li>
                <li
                    class="flex md:w-full items-center sm:after:content-[''] after:w-full after:h-1 after:border-b after:border-gray-800 after:border-1 after:hidden sm:after:inline-block after:mx-6 xl:after:mx-10">
                    <span
                        class="flex items-center after:content-['/'] sm:after:hidden after:mx-2 after:text-gray-800"></span>
                    Testing
                </li>
                <li class="flex items-center">
                    <span
                        class="flex items-center after:content-['/'] sm:after:hidden after:mx-2 after:text-gray-800"></span>
                    Deploy
                </li>
            </ol>

        </div>
        <div class="grid grid-cols-3 my-5 gap-4 mx-5 ">
           <div v-for="value in serviceList" class="col-span-3 md:col-span-1">
               <div
                   class="relative max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm">
                   <!-- <a href="#">
                       <img class="rounded-t-lg" :src="value.img" alt="" />
                   </a> -->
                   <div class="p-5">
                       <a href="#">
                           <h5 class="mb-2 text-xl font-bold tracking-tight text-gray-900">{{ value.name }}</h5>
                       </a>
                       <p class="mb-3 font-normal text-gray-700 text-justify">{{ value.desc }}</p>
                   </div>
               </div>
           </div>

            
        </div>
    </div>
</template>