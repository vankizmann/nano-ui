<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Trigger">
                <n-select v-model="binds.trigger" :options="triggers" />
            </n-form-item>
            <n-form-item label="Click close">
                <n-switch v-model="clickClose">Close the popover on click</n-switch>
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="disabled">Disable the last option</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row" :key="'menu-' + binds.trigger">
                <n-button type="primary">Open menu</n-button>
                <n-popover v-bind="binds" :width="200">
                    <n-popover-group>Account</n-popover-group>
                    <n-popover-option icon="fa fa-user" :click-close="clickClose" @click="select('Profile')">Profile</n-popover-option>
                    <n-popover-option icon="fa fa-cog" :click-close="clickClose" @click="select('Settings')">Settings</n-popover-option>
                    <n-popover-option icon="fa fa-bell" :click-close="clickClose" @click="select('Notifications')">Notifications</n-popover-option>
                    <n-popover-group>Session</n-popover-group>
                    <n-popover-option icon="fa fa-sign-out-alt" :click-close="clickClose" :disabled="disabled" @click="select('Logout')">Logout</n-popover-option>
                </n-popover>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Triggers } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', trigger: 'click',
            },
            clickClose: true,
            disabled: false,
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        triggers()
        {
            return Triggers;
        },

    },

    methods: {

        select(label)
        {
            this.Notify.make(label + ' clicked', 'primary');
        },

    },

};
</script>