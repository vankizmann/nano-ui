<template>
    <n-table style="height: 480px;" :items="items" v-model:filter="filter" v-model:sortProp="sortProp" v-model:sortDir="sortDir" :render-select="true" :render-expand="true" :render-handle="true" :allow-drag="true" child-prop="cities" :item-height="64" @update:items="move">
        <n-table-column label="Name" type="string" prop="name" :sort="true" :filter="true" />
        <n-table-column label="Population" type="string" prop="population" :sort="true" :filter="true" />
        <n-table-column label="Size" type="string" prop="size" :sort="true" :filter="true" />
        <n-table-column label="Image" type="image" prop="flag" :fixed-width="90" />
    </n-table>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { chunkedList } from "@demo-data";

// The table only reports sorting and filters; the rows are sorted and filtered
// here. Population and size are German numbers ("11.070.000", "207,4 qkm"),
// so they are compared as numbers and the names as text.
const number = (value) => {
    return parseFloat(String(value).replace(/\./g, '').replace(',', '.'));
};

const compare = (prop, a, b) => {

    if ( prop === 'name' ) {
        return String(a.name).localeCompare(String(b.name));
    }

    return number(a[prop]) - number(b[prop]);
};

// Size is tested as a number string, so "35751", "35.751" and "35.751 qkm"
// all find "35.751 qkm", and "207,4" finds "207,4 qkm". Name and population
// are tested as text.
const digits = (value) => {
    return String(value).replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '');
};

// One filter from the table: li includes, nl excludes, eq equals and new
// differs from the value, ignoring case.
const matches = (row, filter) => {

    let [value, search] = [
        String(row[filter.property] ?? '').toLowerCase(), String(filter.value).toLowerCase(),
    ];

    if ( filter.property === 'size' ) {
        [value, search] = [digits(value), digits(search)];
    }

    if ( filter.operator === 'nl' ) {
        return ! value.includes(search);
    }

    if ( filter.operator === 'eq' ) {
        return value === search;
    }

    if ( filter.operator === 'new' ) {
        return value !== search;
    }

    return value.includes(search);
};

// Records every row of a tree by id, without its cities, and the ids of each
// parent's children in order; the top level has the parent null.
const index = (list, parent = null, map = { rows: new Map(), children: new Map() }) => {

    map.children.set(parent, list.map((row) => row.id));

    list.forEach(({ cities, ...row }) => {
        map.rows.set(row.id, row);
        index(cities || [], row.id, map);
    });

    return map;
};

// The table drops into the filtered view and returns a new tree of the shown
// rows only. This carries the drop over to all rows: under each parent, the
// hidden rows keep their places and the shown rows fill the places of the
// rows shown before, in their new order; rows dropped into a parent that had
// fewer shown rows go to the end.
const merge = (rows, shown, dropped) => {

    const [all, before, after] = [
        index(rows), index(shown), index(dropped),
    ];

    const build = (parent) => {

        const [queue, ids] = [
            [...(after.children.get(parent) || [])], [],
        ];

        for ( const id of all.children.get(parent) || [] ) {

            if ( ! before.rows.has(id) ) {
                ids.push(id);
            } else if ( queue.length ) {
                ids.push(queue.shift());
            }
        }

        return [...ids, ...queue].map((id) => {

            const [row, cities] = [
                after.rows.get(id) || all.rows.get(id), build(id),
            ];

            return cities.length ? { ...row, cities } : { ...row };
        });
    };

    return build(null);
};

export default {

    data()
    {
        return {
            rows: chunkedList().flat(), items: [], filter: [], sortProp: 'id', sortDir: 'desc',
        };
    },

    watch: {

        filter: 'apply',
        sortProp: 'apply',
        sortDir: 'apply',

    },

    created()
    {
        this.apply();
    },

    methods: {

        // A state stays when it or one of its cities passes every filter;
        // a state that passes keeps all its cities, otherwise only those that
        // pass. Rows and cities are then sorted by the active column.
        apply()
        {
            const passes = (row) => {
                return this.filter.every((filter) => matches(row, filter));
            };

            const sort = (list) => {

                if ( this.sortProp === 'id' ) {
                    return list;
                }

                const dir = this.sortDir === 'desc' ? -1 : 1;

                return [...list].sort((a, b) => dir * compare(this.sortProp, a, b));
            };

            const items = this.rows.map((row) => {

                const cities = passes(row) ? (row.cities || []) : (row.cities || []).filter(passes);

                return {
                    ...row, cities: sort(cities),
                };
            });

            this.items = sort(items.filter((row) => passes(row) || row.cities.length));
        },

        // A drop changes the shown rows; it is carried over to all rows, so it
        // stays when a filter or the sorting changes next.
        move(items)
        {
            this.rows = merge(this.rows, this.items, items);

            this.items = items;
        },

    },

};
</script>