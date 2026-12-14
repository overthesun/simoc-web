<!--
Initial welcome screen component. Basic HTML component with the exception of
the button click sending the user to the login screen.
Future version should use a cookie and store the current version number of SIMOC
the user last accepted the welcome message on.
If it matches on mounted then the component should automatically send the user
to the entry screens to prevent this from popping up on repeat vistors.
-->

<template>
    <div class="entry-wrapper">
        <!-- Normal Mode -->
        <BaseEntry v-if="!kioskMode">
            <template #entry-main>
                <div class="welcome-wrapper">
                    <p class="welcome-title">WELCOME TO SIMOC</p>

                    <p>SIMOC is a Scalable, Interactive Model of an Off-world Community
                       built from authentic NASA data.</p>

                    <p>With SIMOC you can design your own Mars or Moon habitat,
                       selecting the number of astronauts, mechanical life support, food rations,
                       plants to grow in your greenhouse, solar panels, batteries, and more.</p>

                    <p>Then set your model in motion and learn if your astronauts make it... or not!
                       SIMOC encourages you to explore the configuration until you find the right
                       combination to sustain your astronauts.</p>

                    <p>By pressing the PROCEED button below, you confirm that you have
                       read and agree to the <a class="link"
                       href="https://simoc.space/about/end-user-license-agreement/" target="_blank">
                       End User License Agreement</a>. You will have the choice of a Guest or
                       User Account if you desire to store session data. No personal information
                       will be stored or used by the developer <a class="link"
                       href="https://overthesun.com/" target="_blank">Over the Sun, LLC.</a>.</p>
                </div>
            </template>

            <template #entry-button>
                <v-btn-menu @click="toLogin">PROCEED</v-btn-menu>
            </template>
        </BaseEntry>
        <!-- Kiosk Mode -->
        <BaseEntry v-else>
            <template #entry-main>
                <div class="welcome-wrapper">
                    <p class="welcome-title">WELCOME TO MARS!</p>

                    <p>To live on Mars you will need to carefully manager your air, water, food,
                        and energy generation to survive. In this computer simulation of a Mars
                        habitat, you choose the number of astronauts, the size of your habitat, the
                        plants in your greenhouse, solar panels and batteries.</p>

                    <p>Will you have enough electricity to make it through the night? Enough food
                        to last for a month? Can you survive on Mars?</p>
                </div>
            </template>

            <template #entry-button>
                <button class="btn-normal" @click="toConfiguration">NEW MISSION</button>
            </template>
        </BaseEntry>
    </div>
</template>

<script>
import {storeToRefs} from 'pinia'
import {useDashboardStore} from '../../store/modules/DashboardStore'
import {BaseEntry} from '../base'

export default {
    components: {
        BaseEntry,
    },
    setup() {
        const dashboard = useDashboardStore()
        const {kioskMode} = storeToRefs(dashboard)
        return {kioskMode}
    },
    methods: {
        toLogin() {
            this.$router.push('entry')
        },
        toConfiguration() {
            this.$router.push('configuration')
        },
    },
}
</script>

<style lang="scss" scoped>
.entry-wrapper {
    height: 100%;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    box-sizing: border-box;
}

.welcome-wrapper {
    height: 100%;
    width: 100%;
}

.welcome-title {
    margin-top: 0;
    font-weight: bold;
}

p {
    font-family: "Open Sans", sans-serif;
}
</style>
