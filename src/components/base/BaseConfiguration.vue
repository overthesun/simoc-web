<!--
This component is the base component for creating the configuration wizard view.
The slots within are used to populate the various sections with the approriate component passed in
via the 'ConfigurationView' component.<template>
The plan was that by configuring the base component in this way that the layout could be used
for future features such as payload creator, greenhouse editor, etc for within the dashboard.
With a familiar layout, and only the need to populate the slots with the approriate filler.
A number of modifications would be needed to modify things like the title, and the configuration
menu button being present on other unrelated configurations.
 -->

<template>
    <div class="configuration-wrapper">
        <!-- The form side of the wizard screen -->
        <section :class="{'is-active': activePanel === 'configuration'}" class="wizard-wrapper">
            <header>
                <h2 class="section-title">SIMULATION CONFIGURATION</h2>
                <button class="section-toggle" type="button" aria-controls="configuration-content"
                        :aria-expanded="activePanel === 'configuration'"
                        @click="activePanel = activePanel === 'configuration' ? 'reference' : 'configuration'">
                    SIMULATION CONFIGURATION
                </button>
            </header>
            <main id="configuration-content" class="main main-wizard">
                <slot name="main-wizard-input" />
            </main>
            <footer class="footer">
                <slot name="wizard-configuration-footer" />
            </footer>
        </section>
        <!-- The reference side of the wizard screen -->
        <section :class="{'is-active': activePanel === 'reference'}" class="reference-wrapper">
            <header>
                <h2 class="section-title">REFERENCE</h2>
                <button class="section-toggle" type="button" aria-controls="reference-content"
                        :aria-expanded="activePanel === 'reference'"
                        @click="activePanel = activePanel === 'configuration' ? 'reference' : 'configuration'">
                    REFERENCE
                </button>
            </header>
            <!--
              This is the navigation section at the top of the wizard reference.
              class-binding to a universal variable is used to dictate which one is set to active.
              The universal variable is used so that things like the wizard form headers can be
              used to set what the active section is. Such as clicking a title and the approriate
              reference entry appearing on the right side.
            -->
            <nav class="configuration-options reference-options">
                <div v-if="simLocation === 'mars'"
                     :class="{'option-item-active' : activeReference === 'Layout'}"
                     class="option-item" @click="activeReference = 'Layout'">LAYOUT</div>
                <div :class="{'option-item-active' : activeReference === 'Graphs'}"
                     class="option-item" @click="activeReference = 'Graphs'">GRAPHS</div>
                <div :class="{'option-item-active': activeReference === 'Reference'}"
                     class="option-item" @click="activeReference = 'Reference'">REFERENCE</div>
                <!--<div class='option-item' @click="activeReference = 'Recommended'"
                         :class="{'option-item-active' : 'Recommended'===activeReference}">RECOMMENDED</div>
                         Enabled Once Recommended Is Completed
                <div class='option-item option-item-disabled'>RECOMMENDED</div>-->
            </nav>
            <main id="reference-content" class="main main-reference">
                <slot name="main-wizard-reference" />
            </main>
            <footer class="footer">
                <slot name="footer-wizard-reference" />
            </footer>
        </section>
    </div>
</template>

<script>
import {storeToRefs} from 'pinia'
import {useWizardStore} from '../../store/modules/WizardStore'
import {useDashboardStore} from '../../store/modules/DashboardStore'

export default {
    setup() {
        const wizard = useWizardStore()
        const dashboard = useDashboardStore()
        const {simLocation} = storeToRefs(dashboard)
        const {activeReference, activePanel} = storeToRefs(wizard)
        return {activeReference, activePanel, simLocation}
    },
}
</script>

<style lang="scss" scoped>
.configuration-wrapper {
    position: relative;
    height: 80vh;
    width: 80vw;
    max-width: 1200px;
    margin: auto;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-rows: minmax(0,1fr);
    box-sizing: border-box;
    background-color: #1e1e1eaa;
    border: 1px solid #666;
    border-radius: 5px;
}

.wizard-wrapper, .reference-wrapper {
    height: 100%;
    width: 100%;
    padding: 16px;
    box-sizing: border-box;
    display: grid;
    grid-row-gap: 32px;
}

.wizard-wrapper {
    border-right: 1px solid #666;
    grid-template-rows: 22px minmax(0,1fr) 48px;
}

.reference-wrapper {
    grid-template-rows: 22px 32px minmax(0,1fr) 48px;
}

.main-reference {
    width: 100%;
    overflow: hidden;
}

    header {
        min-width: 0;
        width: 100%;
        position: relative;

        &:after {
            position: absolute;
            content: "";
            display: block;
            width: 100%;
            border-bottom: 2px solid #999;
            left: 0;
            top: 100%;
            margin-top: 16px;
        }
    }

    .section-title, .section-toggle {
        font-family: "Nasalization", "Open Sans", sans-serif;
        font-weight: 200;
        font-size: 22px;
        display:flex;
        justify-content:flex-start;
        align-items:center;
        position:relative;
        margin: 0;
    }

    .section-title {
        text-decoration: none;

        &:after {
            content: none;
        }
    }

    .section-toggle {
        display: none;
    }

    .section-select{
        border:none;
        background:transparent;
        color: #eee;
        width:auto;
        height:100%;
        //padding:2px 4px;
        font-size:24px;
        font-weight:600;
        position:relative;
        //text-decoration: underline;
        //text-decoration-color: lightgreen;

        &:hover{
            cursor:pointer;
        }

        &:focus{
            outline:none;
        }

        option{
            font-size: 16px;
            color:#1e1e1e;
        }
    }

    .configuration-options{
        width:100%;
        display:flex;
        /* use this when Recommended is restored
        justify-content:space-between;*/
        justify-content: space-evenly;
        align-items:center;
        font-size:24px;
        font-weight:600;
    }

    .main-wizard{
        min-height:0;
        height:100%;
        overflow:hidden;
        overflow-y:auto;
        position:relative;
    }

    .option-item{
        position:relative;
        font-size:0.9em;

        &:hover{
            cursor:pointer;
        }

        &:after{
            box-sizing:border-box;
            position:absolute;
            right:0;
            top:100%;
            content:"";
            width:0;
            border-bottom: 2px solid lightgreen;
            transition: width .2s ease;
        }

        &-active:after{
            width:100%;
            left:0;
        }

        &-disabled{
            color:#999;
        }
    }

@media (max-width: 899px) {
    .configuration-wrapper {
        height: 100%;
        min-height: 0;
        width: 100%;
        max-width: none;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
        border-radius: 0;
    }

    .wizard-wrapper, .reference-wrapper {
        height: auto;
        min-height: 0;
        width: auto;
        flex: 0 0 48px;
        padding: 0 16px;
        overflow: hidden;
    }

    .wizard-wrapper.is-active, .reference-wrapper.is-active {
        flex: 1 1 auto;
        padding: 16px;
    }

    .reference-wrapper.is-active .main-reference {
        min-height: 0;
    }

    .wizard-wrapper:not(.is-active) > :not(header),
    .reference-wrapper:not(.is-active) > :not(header) {
        display: none;
    }

    .wizard-wrapper:not(.is-active) header,
    .reference-wrapper:not(.is-active) header {
        height: 100%;
    }

    .section-title {
        display: none;
    }

    .section-toggle {
        display: flex;
        width: 100%;
        height: 100%;
        padding: 0;
        border: 0;
        background: transparent;
        color: inherit;
        text-align: left;
        cursor: pointer;

        &:after {
            content: "";
            width: 9px;
            height: 9px;
            margin-left: auto;
            margin-right: 4px;
            border-right: 2px solid currentColor;
            border-bottom: 2px solid currentColor;
            transform: translateY(-2px) rotate(45deg);
            transition: transform .2s ease;
        }

        &[aria-expanded="true"]:after {
            transform: translateY(2px) rotate(225deg);
        }
    }

    .section-toggle:focus-visible {
        outline: 2px solid lightgreen;
        outline-offset: 3px;
    }
}
</style>
