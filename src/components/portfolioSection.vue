<script setup>
import { onMounted, ref } from 'vue';
import staticWebsite from '@/assets/images/staticWebsite.png';
import pnlImage from '@/assets/images/pnl.png';

var projectList = ref();

onMounted(() => {
    projectList.value = [
        {
            tech: 'Website',
            name: 'Holistic Healing 4 Life',
            img: pnlImage,
            desc: 'Something here',
            client: 'Holistic Healing 4 Life',
            url: 'https://holistichealing4life.com/'
        },
        {
            tech: 'Web Application',
            name: 'Pedrollo CRM - Sales',
            img: pnlImage,
            desc: 'Something here',
            client: 'Pedrollo nK Limited',
            url: 'http://103.4.66.109:9999/',
        },
        {
            tech: 'Web Application',
            name: 'PNL CRM - Sales',
            img: pnlImage,
            desc: 'Something here',
            client: 'PNL Holdings Limited',
            url: 'http://103.4.66.109:9900/',
        },
        {
            tech: 'Web Application',
            name: 'REL Motors CRM - Sales & Inventory',
            img: pnlImage,
            desc: 'Something here',
            client: 'REL Motors Limited',
            url: 'https://crm.subaru-world.com/',
        },
        {
            tech: 'Web Application',
            name: 'Easy Appointment',
            img: pnlImage,
            desc: 'Something here',
            client: 'Epic Health Care, CTG'
        },
        {
            tech: 'Web Application',
            name: 'Learning Management System',
            img: pnlImage,
            desc: 'Something here',
            client: "Speaker's Council",
            url: 'https://lims.azneo.com.bd/'
        },
        {
            tech: 'Web Application',
            name: 'DMAS',
            img: pnlImage,
            desc: 'A document management and approval system',
            client: "Azneo Limited"
        },
        {
            tech: 'Website',
            name: 'Azneo Limited',
            img: staticWebsite,
            desc: 'Something here',
            client: 'Azneo Limited',
            url: 'https://azneo.irfansifat.xyz/'
        },
        {
            tech: 'Website',
            name: 'Hill Plantation Limited',
            img: staticWebsite,
            desc: 'Something here',
            client: 'Hill Plantation Limited',
            url: 'https://hpl.irfansifat.xyz/'
        },
        {
            tech: 'Web Application',
            name: 'TODO App',
            img: staticWebsite,
            desc: 'Something here',
            client: 'Myself',
            url: 'https://todoapp.irfansifat.xyz'
        },
        {
            tech: 'Website',
            name: 'Subaru Bangladesh',
            img: staticWebsite,
            desc: 'Something here',
            client: 'REL Motors Limited',
            url: 'http://subaru-bd.com/'
        },
    ];
});

</script>

<template>
    <center>
        <h1 class="text-2xl md:text-5xl font-semibold tracking-widest uppercase mt-15">Portfolio</h1>
        <p class="font-semibold mt-5 tracking-widest"><span class="text-teal-700">My</span> <span
                class="pacifico">Cases</span></p>
    </center>
    <!-- <div class="flex justify-between text-gray-800 font-bold text-sm md:text-lg mx-1 md:mx-80 mt-15 mb-15 w-fill">
        <p class="hover:cursor-pointer hover-animate-border">All</p>
        <p class="hover:cursor-pointer hover-animate-border">Web Application</p>
        <p class="hover:cursor-pointer hover-animate-border">Website</p>
        <p class="hover:cursor-pointer hover-animate-border">WordPress</p>
        <p class="hover:cursor-pointer hover-animate-border">Canva</p>
        <p class="hover:cursor-pointer hover-animate-border">Figma</p>
    </div> -->

    <div class="m-5 md:m-20 grid grid-cols-3 gap-10">
        <!-- <div class="grid place-items-center col-span-3">
            <h1
                class="text-5xl md:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-teal-700 leading-50">
                Developing
            </h1>
        </div> -->
        <div class="col-span-3 md:col-span-1 webapplication bg-white shadow-lg" v-for="project in projectList">
            <div class="">
                <!-- <a href="#"> -->
                <!-- <img class="rounded-3xl p-5 transition-transform duration-300 hover:scale-110" :src="project.img"
                    alt="" /> -->
                <!-- </a> -->
                <p class="px-5 text-teal-800 font-bold uppercase text-sm tracking-widest montserrat bg-teal-100">{{
                    project.tech }}
                </p>
                <div class="px-5 py-3">
                    <a href="#">
                        <h5 class="mb-2 text-xl font-semibold tracking-wide text-gray-700 whitespace-nowrap">{{
                            project.name
                            }}</h5>
                    </a>
                    <p class="hidden mb-3 mt-3 font-normal text-gray-700 dark:text-gray-400 text-justify">{{
                        project.desc }}
                    </p>
                    <p class="text-gray-700 font-semibold text-sm tracking-widest montserrat"><span
                            class="font-bold">Client:</span> {{
                                project.client }}
                    </p>
                    <br>
                    <a v-if="project.url" :href="project.url" target="_blank" class="text-teal-700 hover:underline">Click Here To View</a>
                </div>

            </div>
        </div>
    </div>
</template>